"use client";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {useI18n} from "@/lib/i18n";
const tips:Record<string,string[]>={
"smart-build":["Enter what you can spend in dirhams. Pick your main activity and leave brands open for more choices. For a Full HD screen choose 1080p.","Indiquez votre budget en dirhams et votre usage principal. Gardez toutes les marques. Pour un écran Full HD, choisissez 1080p.","أدخل ميزانيتك بالدرهم واختر الاستخدام الأساسي واترك الماركات مفتوحة. لشاشة Full HD اختر 1080p."],
catalog:["Open a part to see what it does, which models fit and where to check prices.","Ouvrez une fiche pour comprendre le rôle de la pièce et vérifier son prix et sa compatibilité.","افتح صفحة القطعة لتفهم دورها وتراجع السعر والتوافق."],
prices:["Check the exact model, condition, shipping and warranty with the seller. Dates show when each price was recorded.","Vérifiez la référence, l’état, les frais de livraison et la garantie. La date indique le relevé du prix.","تأكد من الموديل والحالة والتوصيل والضمان عند البائع. التاريخ هو تاريخ تسجيل السعر."],
used:["Ask to see the part working. Check the receipt, warranty and return terms before paying.","Demandez un test, la facture et les conditions de retour avant de payer.","اطلب تجربة القطعة والفاتورة وتأكد من الضمان والإرجاع قبل الدفع."],
saved:["Builds are stored in this browser. Export a copy before clearing site data or switching devices.","Les configurations sont enregistrées dans ce navigateur. Exportez une copie avant d’effacer les données ou de changer d’appareil.","التجميعات محفوظة في هذا المتصفح. صدّر نسخة قبل مسح البيانات أو تغيير الجهاز."],
upgrade:["Start with the parts you own. Enter only the amount you can spend on replacements.","Sélectionnez vos pièces actuelles et indiquez le budget réservé aux nouvelles pièces.","اختر قطع جهازك الحالي وأدخل ميزانية الترقية فقط."],
compare:["Choose two parts of the same type. Compare their prices and features side by side.","Choisissez deux pièces du même type pour comparer leurs prix et caractéristiques.","اختر قطعتين من النوع نفسه وقارن الثمن والمواصفات."],
estimator:["Match the parts and condition of your PC. Use the estimate as a starting point for negotiation.","Indiquez les pièces et leur état. Utilisez l’estimation comme point de départ pour négocier.","حدد القطع وحالتها واستعمل التقدير كنقطة بداية للتفاوض."],
settings:["Choose a language and display theme. Export your builds before resetting data.","Choisissez la langue et le thème. Exportez vos configurations avant toute réinitialisation.","اختر اللغة والمظهر. صدّر تجميعاتك قبل إعادة الضبط."],
builder:["Choose a part to see compatible options. Open the total to review your PC and export a copy.","Choisissez une pièce pour voir les options compatibles. Ouvrez le total pour vérifier et exporter la configuration.","اختر قطعة لرؤية الخيارات المتوافقة. اضغط على المجموع للمراجعة والتصدير."],
};
export function Help(){
 const path=usePathname(),page=path.split("/")[1],{locale,t}=useI18n(),i=["en","fr","ar"].indexOf(locale);
 if(!page||page==="showroom"||page==="admin")return null;
 const tip=tips[page]??["Start with your budget. You can change individual parts later.","Commencez par votre budget. Vous pourrez ensuite changer chaque pièce.","ابدأ بميزانيتك ويمكنك تغيير القطع لاحقاً."];
 return <details key={path} className="page-help container-page"><summary>{["How do I use this page?","Comment utiliser cette page ?","كيف أستعمل هذه الصفحة؟"][i]}</summary><p>{tip[i]}</p>
 <dl>{["cpu","motherboard","ram","gpu","storage","cooler","case","psu"].map(k=><div key={k}><dt>{t("category."+k)}</dt><dd>{t("category."+k+".desc")}</dd></div>)}</dl>
 <Link href={page==="smart-build"?"/builder":"/smart-build"}>{page==="smart-build"?t("nav.builder"):["Help me choose a PC","Aidez-moi à choisir","ساعدني في الاختيار"][i]} →</Link></details>
}
