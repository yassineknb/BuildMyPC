import {notFound} from "next/navigation";
import {configured} from "@/lib/operations";
import {Console} from "./console";
export const dynamic="force-dynamic";
export const metadata={title:"Retail operations",robots:{index:false,follow:false}};
export default function Operations(){
 if(!configured)notFound();
 return <Console/>;
}
