export function pilotEnabled(){
 return !process.env.VERCEL&&process.env.BM_LOCAL_PILOT==="1"&&(process.env.BM_PILOT_OWNER?.length??0)>=40;
}
