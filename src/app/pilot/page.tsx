import {notFound} from "next/navigation";
import {pilotEnabled} from "@/lib/pilot-mode";
import {Desk} from "./desk";
export const dynamic="force-dynamic";
export const metadata={title:"Local retailer pilot",robots:{index:false,follow:false}};
export default function PilotPage(){if(!pilotEnabled())notFound();return <Desk/>}
