import {getProduct} from "./catalog";
import {moroccoDay} from "./morocco";

export const trialPlans={Free:0,Starter:199,Business:499,Premium:999};
export type Tier=keyof typeof trialPlans;
export type Merchant={id:string;name:string;domain:string;city:string;state:"pending"|"verified"|"suspended";rate:number;leadFee:number;tier:Tier;created:string};
export type Listing={product:string;condition:"new"|"used";price:number;stock:"available"|"order"|"sold";warranty:string;url:string;at:string};
export type Lead={id:string;merchant:string;reference:string;parts:string[];city:string;budget:number;created:string;stage:"pending"|"qualified"|"disputed"|"rejected"|"paid";fee:number;rate:number;reply?:{parts:number;delivery:number;assembly:number;until:string;warranty:string}};
export type Charge={id:string;merchant:string;date:string;kind:"sale"|"subscription"|"ad"|"expense";amount:number;state:"pending"|"confirmed"|"paid"|"rejected"|"refunded";basis:number;ref:string;note:string};
export type Submission={id:string;merchant:string;kind:"review"|"ad"|"build";text:string;product:string;budget:number;cost:number;spent:number;impressions:number;clicks:number;state:"pending"|"approved"|"rejected"};
export type Pilot={shops:Merchant[];items:Record<string,Listing[]>;delivery:Record<string,Record<string,number>>;leads:Lead[];charges:Charge[];posts:Submission[];plans:typeof trialPlans};
export function emptyPilot():Pilot{return {shops:[],items:{},delivery:{},leads:[],charges:[],posts:[],plans:{...trialPlans}}}
function check(value:unknown,message="Invalid data"):asserts value{if(!value)throw Error(message)}
function field(v:unknown,max=90){check(typeof v==="string"&&v.trim()&&v.length<=max&&!/[\x00-\x1f]/.test(v));return v.trim()}
function amount(v:unknown,low=0,high=1000000){
 check((typeof v==="string"||typeof v==="number")&&/^\d+(\.\d{1,2})?$/.test(String(v))&&Number(v)>=low&&Number(v)<=high,"Check the amount in MAD");
 return Number(v)
}
const money=(n:number)=>Math.round(n*100)/100;
const id=()=>crypto.randomUUID();
export const header="product,condition,price,stock,warranty,url";
export function importOffers(csv:string,domain:string){
 const lines=csv.replace(/^\uFEFF/,"").trim().split(/\r?\n/);
 check(lines.shift()===header&&lines.length>0&&lines.length<=500,"Use the CSV template and 1 to 500 rows");
 const seen=new Set<string>(),urls=new Set<string>();
 return lines.map((line,i):Listing=>{
   const cells:string[]=[];let text="",quoted=false;
   for(let j=0;j<line.length;j++){
    const c=line[j];
    if(c==='"'&&quoted&&line[j+1]==='"'){text+='"';j++}
    else if(c==='"')quoted=!quoted;
    else if(c===","&&!quoted){cells.push(text.trim());text=""}else text+=c;
   }
   cells.push(text.trim());
   const [product,condition,price,stock,warranty,url]=cells;
   check(!quoted&&cells.length===6&&getProduct(product)&&["new","used"].includes(condition)&&["available","order","sold"].includes(stock),"Invalid product, condition or stock on line "+(i+2));
   const link=new URL(url);
   check(link.protocol==="https:"&&link.hostname.replace(/^www\./,"")===domain&&!link.username&&!link.password&&!link.port&&url.length<1024,"Use your own HTTPS store links");
   const key=product+"."+condition;
   check(!seen.has(key)&&!urls.has(link.href),"Duplicate SKU or URL");seen.add(key);urls.add(link.href);
   return {product,condition:condition as Listing["condition"],price:amount(price,0.01),stock:stock as Listing["stock"],warranty:field(warranty,160),url:link.href,at:new Date().toISOString()};
 })
}
export function basket(state:Pilot,parts:string[],city:string,condition:Listing["condition"]="new",now=Date.now()){
 const ids=[...new Set(parts)];
 if(!ids.length)return [];
 return state.shops.filter(s=>s.state==="verified").flatMap(s=>{
  const items=ids.map(p=>state.items[s.id]?.find(o=>o.product===p&&o.condition===condition&&o.stock==="available"&&Date.parse(o.at)>now-86400000));
  const shipping=state.delivery[s.id]?.[city];
  if(items.some(x=>!x)||typeof shipping!=="number")return [];
  return [{shop:s.name,shipping,total:money(shipping+items.reduce((total,i)=>total+i!.price,0)),items}];
 }).sort((a,b)=>a.total-b.total)
}
export function report(data:Pilot,merchant?:string){
 const leads=data.leads.filter(l=>!merchant||l.merchant===merchant);
 const charges=data.charges.filter(c=>!merchant||c.merchant===merchant);
 const paid=(kind:Charge["kind"])=>money(charges.filter(c=>c.kind===kind&&c.state==="paid").reduce((n,c)=>n+c.amount,0));
 const fees=money(leads.filter(l=>l.stage==="paid").reduce((n,l)=>n+l.fee,0));
 const due=money(leads.filter(l=>l.stage==="qualified").reduce((n,l)=>n+l.fee,0)+charges.filter(c=>c.kind!=="expense"&&c.state==="confirmed").reduce((n,c)=>n+c.amount,0));
 const gross=money(fees+paid("sale")+paid("subscription")+paid("ad"));
 const orders=charges.filter(c=>c.kind==="sale"&&["paid","confirmed"].includes(c.state)).length;
 return {requests:leads.length,orders,conversionPct:leads.length?money(100*orders/leads.length):null,fees,commissions:paid("sale"),subscriptions:paid("subscription"),ads:paid("ad"),due,gross,expenses:paid("expense"),net:money(gross-paid("expense"))};
}
export type Fields=Record<string,string>;
export function change(data:Pilot,actor:string,v:Fields){
 const admin=actor==="admin",now=new Date().toISOString();
 if(v.op==="register"){
  const domain=field(v.domain).toLowerCase().replace(/^www\./,"");
  check(/^[a-z0-9][a-z0-9.-]+\.[a-z]{2,}$/.test(domain)&&!data.shops.some(s=>s.domain===domain),"Invalid or existing domain");
  const merchant:Merchant={id:id(),name:field(v.name),domain,city:field(v.city,60),state:"pending",rate:0,leadFee:0,tier:"Free",created:now};
  data.shops.push(merchant);return merchant.id;
 }
 check(actor!=="guest","Sign in");
 if(v.op==="pricing"){
   check(admin&&Object.hasOwn(data.plans,v.tier)&&v.tier!=="Free");
   data.plans[v.tier as Tier]=amount(v.amount);return;
 }
 const mid=admin?v.merchant:actor;
 const shop=data.shops.find(s=>s.id===mid);check(shop,"Unknown shop");
 if(v.op==="terms"){
   check(admin&&["verified","suspended"].includes(v.state)&&Object.hasOwn(data.plans,v.tier));
   check(v.state!=="verified"||v.checked==="on","Verify store ownership before approval");
   shop.state=v.state as Merchant["state"];shop.rate=amount(v.rate,0,100);shop.leadFee=amount(v.fee);
   shop.tier=v.tier as Tier;return;
 }
 check(shop.state==="verified","Merchant verification required");
 if(v.op==="feed"){
  check(v.authorized==="on","Confirm feed ownership");
  data.items[mid]=importOffers(v.csv,shop.domain);return;
 }
 if(v.op==="delivery"){
   const city=field(v.city,60);check(!["__proto__","constructor","prototype"].includes(city));
   data.delivery[mid]={...data.delivery[mid],[city]:amount(v.amount)};return;
 }
 if(v.op==="lead"){
   check(admin&&v.consent==="on","Confirmed consent required");
   const reference=field(v.reference).toUpperCase(),parts=[...new Set(field(v.parts,1000).split(",").map(p=>p.trim()))].sort(),city=field(v.city,60);
   check(/^BM-[A-F0-9]{8}$/.test(reference)&&parts.length>0&&parts.every(p=>getProduct(p)),"Check the BM reference and product IDs");
   check(!data.leads.some(l=>l.merchant===mid&&(l.reference===reference||l.city===city&&l.parts.join()===parts.join()&&Date.parse(l.created)>Date.now()-86400000)),"Duplicate reference or same basket and city within 24 hours. Review manually.");
   data.leads.push({id:id(),merchant:mid,reference,parts,city,budget:amount(v.budget,1),created:now,stage:"pending",fee:shop.leadFee,rate:shop.rate});return;
 }
 if(v.op==="charge"){
   check(admin&&["subscription","ad","expense"].includes(v.kind));
   const ref=field(v.ref);check(!data.charges.some(c=>c.merchant===mid&&c.ref===ref),"Duplicate reference");
   const cost=v.kind==="subscription"?data.plans[shop.tier]:amount(v.amount,0.01);
   check(cost>0,"Free tier has no charge");
   data.charges.push({id:id(),merchant:mid,date:now,kind:v.kind as Charge["kind"],amount:cost,basis:cost,state:v.kind==="expense"?"paid":"pending",ref,note:field(v.note,160)});return;
 }
 if(v.op==="settle"){
   const bill=data.charges.find(c=>c.id===v.id&&c.merchant===mid);
   check(admin&&bill);
   const next={pending:["confirmed","rejected"],confirmed:["paid","rejected"],paid:["refunded"],refunded:[],rejected:[]};
   check((next[bill.state] as string[]).includes(v.state),"Invalid settlement transition");
   bill.state=v.state as Charge["state"];return;
 }
 if(v.op==="post"){
   check(["ad","review","build"].includes(v.kind));
   check(v.kind==="ad"||admin,"Only moderators can record community submissions");
   if(v.kind==="ad")check(getProduct(v.product)&&data.items[mid]?.some(o=>o.product===v.product),"List the item first");
   data.posts.push({id:id(),merchant:mid,kind:v.kind as Submission["kind"],text:field(v.text,360),product:v.kind==="ad"?v.product:"",budget:v.kind==="ad"?amount(v.budget,1):0,cost:v.kind==="ad"?amount(v.cost,0.01):0,spent:0,clicks:0,impressions:0,state:"pending"});return;
 }
 if(v.op==="moderate"||v.op==="event"){
   const post=data.posts.find(p=>p.id===v.id&&p.merchant===mid);check(admin&&post);
   if(v.op==="moderate"){check(["approved","rejected"].includes(v.state));post.state=v.state as Submission["state"];return}
   check(post.kind==="ad"&&post.state==="approved"&&post.spent+post.cost<=post.budget);
   if(v.event==="view")post.impressions++;
   else{check(v.event==="click"&&post.clicks<post.impressions);post.clicks++;post.spent=money(post.spent+post.cost)}return;
 }
 const lead=data.leads.find(l=>l.id===v.id&&l.merchant===mid);check(lead,"Unknown lead");
 if(v.op==="reply"){
   check(["pending","qualified"].includes(lead.stage)&&/^\d{4}-\d\d-\d\d$/.test(v.until)&&v.until>=moroccoDay()&&Number.isFinite(Date.parse(v.until)),"Invalid expiry or closed lead");
   lead.reply={parts:amount(v.parts,1),delivery:amount(v.delivery),assembly:amount(v.assembly),until:v.until,warranty:field(v.warranty,160)};return;
 }
 if(v.op==="stage"){
   const next={pending:["qualified","rejected","disputed"],qualified:["paid","disputed","rejected"],disputed:["qualified","rejected"],rejected:[],paid:["disputed"]};
   check((admin||v.stage==="disputed")&&(next[lead.stage] as string[]).includes(v.stage),"Invalid lead transition");
   if(v.stage==="qualified")check(v.checked==="on","Review the buyer request before qualifying");
   lead.stage=v.stage as Lead["stage"];return;
 }
 check(v.op==="sale"&&admin&&["qualified","paid"].includes(lead.stage)&&v.checked==="on","Verify sale before recording");
 check(!data.charges.some(c=>c.ref===lead.reference&&c.merchant===mid),"Already recorded");
 const basis=amount(v.amount,0.01);
 data.charges.push({id:id(),merchant:mid,date:now,kind:"sale",amount:money(basis*lead.rate/100),basis,state:"pending",ref:lead.reference,note:"Commission "+lead.rate+"%"});
}
