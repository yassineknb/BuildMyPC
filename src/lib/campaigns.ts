// Public, approved campaign information only. Keep payment terms off the client.
export type Campaign={id:string;product:string;url:string;start:string;end:string;store:string};
export const campaigns:readonly Campaign[]=[];
export function activeCampaign(product:string,now:number){
 return campaigns.find(c=>c.product===product&&Date.parse(c.start)<=now&&now<Date.parse(c.end));
}
