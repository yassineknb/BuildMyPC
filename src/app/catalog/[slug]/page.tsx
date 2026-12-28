import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/lib/catalog";
import { ProductDetail } from "@/components/catalog/detail";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Fiche introuvable" };
  const title=product.name+" · Prix au Maroc";
  const description="Comparez les prix de "+product.name+" en dirhams au Maroc, consultez les vendeurs et vérifiez la compatibilité de votre PC.";
  const url="/catalog/"+slug;
  return {title,description,alternates:{canonical:url},openGraph:{title,description,url,images:["/parts/"+product.id+".webp"]}};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const trail={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"BuildMyPC.ma",item:SITE_URL+"/"},
    {"@type":"ListItem",position:2,name:"Composants",item:SITE_URL+"/catalog"},
    {"@type":"ListItem",position:3,name:product.name,item:SITE_URL+"/catalog/"+slug}
  ]};
  const schema={"@context":"https://schema.org","@type":"Product",name:product.name,
    brand:{"@type":"Brand",name:product.brand},description:product.description,
    url:SITE_URL+"/catalog/"+slug,image:SITE_URL+"/parts/"+product.id+".webp"};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([trail,schema]).replace(/</g,"\\u003c")}}/><ProductDetail product={product} /></>;
}
