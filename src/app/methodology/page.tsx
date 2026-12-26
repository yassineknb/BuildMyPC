"use client";
import Link from "next/link";
import {useI18n} from "@/lib/i18n";
const sections=[
["How to read your results","Comprendre les résultats","كيف تقرأ النتائج"],
["Prices and availability","Prix et disponibilité","الثمن والتوفر"],
["Prices come from dated Moroccan listings. Open the seller link to confirm stock, the exact model, delivery fees and warranty. Some listings cover similar versions or sold-out parts.","Les prix proviennent de relevés au Maroc. Vérifiez la référence exacte, le stock, la livraison et la garantie chez le vendeur. Certaines offres concernent des variantes ou des produits épuisés.","الأسعار من عروض مغربية بتاريخ محدد. راجع الموديل والتوفر والتوصيل والضمان عند البائع. قد تشمل العروض إصدارات مشابهة أو قطعاً نافدة."],
["Your total","Votre total","المجموع"],
["We add known prices for selected parts. Custom prices take priority. Missing prices leave the total incomplete. A used value depends on age and condition, and requires a used listing.","Le total additionne les prix connus. Vos prix personnalisés sont prioritaires. Un prix manquant rend la somme incomplète. L’estimation d’occasion dépend de l’âge, de l’état et des offres disponibles.","نجمع الأسعار المعروفة ونعطي الأولوية لأسعارك الخاصة. المجموع ناقص إذا غاب سعر. تقدير المستعمل يحتاج عرضاً ويعتمد على العمر والحالة."],
["Compatibility and 3D","Compatibilité et 3D","التوافق والمعاينة"],
["We check processor fit, memory, power and component sizes against catalog data. A preview can use a similar model. Confirm the motherboard software version, cables and physical clearances with the manufacturer.","Nous vérifions le processeur, la mémoire, l’alimentation et les dimensions selon le catalogue. La vue 3D peut utiliser un modèle proche. Confirmez le BIOS, les câbles et les dimensions auprès du fabricant.","نفحص توافق المعالج والذاكرة والطاقة والأبعاد حسب الكتالوج. قد تستعمل المعاينة نموذجاً مشابهاً. تحقق من إصدار BIOS والكابلات والمسافات مع المصنع."],
["Gaming and speed","Jeux et performances","الألعاب والأداء"],
["Scores compare parts within this catalog. FPS figures are rounded results from independent graphics card tests on a different PC. Each result links to the original tests.","Les scores comparent les composants du catalogue. Les FPS sont des résultats arrondis de tests indépendants sur un autre PC. Chaque résultat renvoie aux tests.","النقاط تقارن قطع الكتالوج. أرقام الإطارات تقريبية من اختبارات مستقلة على جهاز آخر. تجد رابط الاختبار مع النتيجة."]
];
export default function Methodology(){
 const {locale,t}=useI18n(),i=["en","fr","ar"].indexOf(locale);
 return <article className="container-page max-w-3xl py-8"><h1 className="mb-6 text-3xl font-semibold">{sections[0][i]}</h1>
 {[1,3,5,7].map(n=><section key={n} className="mb-6"><h2 className="mb-2 text-xl font-semibold">{sections[n][i]}</h2><p className="leading-relaxed">{sections[n+1][i]}</p></section>)}<Link href="/prices" className="btn btn-secondary">{t("nav.prices")}</Link> <Link href="/builder" className="btn btn-primary">{t("nav.builder")}</Link></article>
}
