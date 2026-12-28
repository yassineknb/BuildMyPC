import Link from "next/link";
import {pilotEnabled} from "@/lib/pilot-mode";
import {Partnership} from "@/components/commerce/partnership";
export const metadata={title:"Partenaires et boutiques PC au Maroc",description:"Recevez des demandes de devis pour des configurations PC au Maroc et proposez votre catalogue.",alternates:{canonical:"/partners"}};
export default function Partners(){return <>{pilotEnabled()&&<Link className="container-page trade-back" href="/pilot">Merchant pilot →</Link>}<Partnership/></>}
