import {configured} from "@/lib/operations";
export const dynamic="force-dynamic";
import {Partnership} from "@/components/commerce/partnership";
export const metadata={title:"Partenaires et boutiques PC au Maroc",description:"Recevez des demandes de devis pour des configurations PC au Maroc et proposez votre catalogue.",alternates:{canonical:"/partners"}};
export default function Partners(){return <Partnership online={configured}/>}
