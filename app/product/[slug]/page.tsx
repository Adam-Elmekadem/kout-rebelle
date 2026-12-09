import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/ProductView";
import { ProductCard } from "@/components/ProductCard";
import { productBySlug, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return { title: p.name, description: p.description, openGraph: { images: [p.image] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  const more = products.filter((p) => p.collection === product.collection && p.slug !== product.slug && !product.pairsWith.includes(p.slug)).slice(0, 4);

  return (
    <>
      <ProductView product={product} />
      {more.length > 0 && (
        <section className="mx-auto border-t hairline px-5 py-20 md:px-[4.5vw]" aria-labelledby="more-title">
          <p className="eyebrow">From the same capsule</p>
          <h2 id="more-title" className="mb-10 mt-2 text-3xl font-semibold tracking-tight">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {more.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
