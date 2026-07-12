import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Star, Check, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/products/$slug")({
  component: ProductPage,
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) return { meta: [{ title: "Product — byfaryal" }] };
    return {
      meta: [
        { title: `${p.name} — byfaryal` },
        { name: "description", content: p.description.slice(0, 155) },
        { property: "og:title", content: `${p.name} — byfaryal` },
        { property: "og:description", content: p.tagline },
        { property: "og:image", content: p.image },
        { name: "twitter:image", content: p.image },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="text-4xl">Product not found</h1>
      <Link to="/collections/$slug" params={{ slug: "all" }} className="mt-4 inline-block underline">Browse all products</Link>
    </div>
  ),
  errorComponent: () => <div className="py-32 text-center">Something went wrong.</div>,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add, setOpen } = useCart();
  const [variant, setVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(product.gallery[0]);
  const [tab, setTab] = useState<"ingredients" | "howto">("ingredients");

  const related = products.filter((p) => p.slug !== product.slug && p.collection === product.collection).slice(0, 4);
  const fbt = products.filter((p) => p.slug !== product.slug).slice(0, 2);

  const buyNow = () => { add(product.slug, variant, qty); setTimeout(() => window.location.assign("/checkout"), 100); };

  return (
    <div>
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-8 lg:py-12">
        <nav className="text-xs tracking-wider uppercase text-[var(--muted-foreground)] flex gap-2 mb-8">
          <Link to="/">Home</Link><span>/</span>
          <Link to="/collections/$slug" params={{ slug: product.collection }}>{product.collection}</Link><span>/</span>
          <span className="text-[var(--ink)] truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* GALLERY */}
          <div className="grid grid-cols-[80px_1fr] gap-4">
            <div className="flex flex-col gap-3">
              {product.gallery.map((g: string, i: number) => (
                <button key={i} onClick={() => setImg(g)} className={`aspect-square overflow-hidden bg-[var(--sand)] border ${img === g ? "border-[var(--ink)]" : "border-transparent"}`}>
                  <img src={g} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="aspect-[4/5] overflow-hidden bg-[var(--sand)]">
              <img src={img} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* INFO */}
          <div>
            <span className="eyebrow text-[var(--cocoa)]">{product.collection}</span>
            <h1 className="mt-3 text-4xl md:text-5xl leading-tight">{product.name}</h1>
            <p className="mt-3 text-lg text-[var(--muted-foreground)]">{product.tagline}</p>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex gap-0.5 text-[var(--caramel)]">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <span className="text-sm text-[var(--muted-foreground)]">{product.rating} · {product.reviews} reviews</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl">${product.price}</span>
              {product.compareAt && <span className="text-lg text-[var(--muted-foreground)] line-through">${product.compareAt}</span>}
            </div>

            <div className="mt-8">
              <p className="text-xs tracking-[0.2em] uppercase mb-3">Shade / Variant: <span className="text-[var(--muted-foreground)]">{variant}</span></p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v: string) => (
                  <button
                    key={v}
                    onClick={() => setVariant(v)}
                    className={`px-4 py-2.5 text-sm border ${variant === v ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--cream)]" : "border-[var(--border)] hover:border-[var(--ink)]"}`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-stretch gap-3">
              <div className="flex items-center border border-[var(--ink)]">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3"><Minus className="h-4 w-4" /></button>
                <span className="px-4 min-w-10 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-4 py-3"><Plus className="h-4 w-4" /></button>
              </div>
              <button
                onClick={() => { add(product.slug, variant, qty); setOpen(true); }}
                className="flex-1 min-w-[200px] bg-[var(--ink)] text-[var(--cream)] py-4 text-xs tracking-[0.25em] uppercase hover:bg-[var(--espresso)]"
              >
                Add to bag · ${(product.price * qty).toFixed(2)}
              </button>
            </div>
            <button
              onClick={buyNow}
              className="mt-3 w-full border border-[var(--ink)] py-4 text-xs tracking-[0.25em] uppercase hover:bg-[var(--ink)] hover:text-[var(--cream)]"
            >
              Buy it now
            </button>

            {/* BENEFITS */}
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {product.benefits.map((b: string) => (
                <li key={b} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-[var(--cocoa)] mt-0.5 shrink-0" /> <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* SHIPPING */}
            <div className="mt-8 pt-8 border-t border-[var(--border)] grid grid-cols-3 gap-4 text-xs">
              {([
                { Icon: Truck, label: "Free ship $75+" },
                { Icon: RotateCcw, label: "30-day returns" },
                { Icon: ShieldCheck, label: "Dermatologist tested" },
              ]).map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[var(--cocoa)]" /> <span>{label}</span>
                </div>
              ))}
            </div>

            {/* TABS */}
            <div className="mt-10">
              <div className="flex gap-6 border-b border-[var(--border)]">
                {(["ingredients", "howto"] as const).map((t) => (
                  <button key={t} onClick={() => setTab(t)} className={`pb-3 text-xs tracking-[0.25em] uppercase ${tab === t ? "border-b-2 border-[var(--ink)]" : "text-[var(--muted-foreground)]"}`}>
                    {t === "ingredients" ? "Ingredients" : "How to use"}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-sm text-[var(--muted-foreground)] leading-relaxed">
                {tab === "ingredients" ? product.ingredients : product.howToUse}
              </p>
              <p className="mt-5 text-sm leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FBT */}
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-20 border-t border-[var(--border)]">
        <h2 className="text-3xl md:text-4xl mb-8">Frequently bought together</h2>
        <div className="bg-[var(--sand)] p-6 lg:p-10 flex flex-col lg:flex-row items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 bg-white overflow-hidden"><img src={product.image} alt="" className="w-full h-full object-cover" /></div>
            {fbt.map((p) => (
              <div key={p.slug} className="flex items-center gap-4">
                <Plus className="h-5 w-5" />
                <div className="w-24 h-24 bg-white overflow-hidden"><img src={p.image} alt="" className="w-full h-full object-cover" /></div>
              </div>
            ))}
          </div>
          <div className="flex-1 text-center lg:text-left">
            <p className="text-sm text-[var(--muted-foreground)]">Bundle total</p>
            <p className="text-2xl">${(product.price + fbt.reduce((s, p) => s + p.price, 0)).toFixed(2)}</p>
          </div>
          <button
            onClick={() => { add(product.slug, variant, 1); fbt.forEach((p) => add(p.slug, p.variants[0], 1)); }}
            className="bg-[var(--ink)] text-[var(--cream)] px-8 py-4 text-xs tracking-[0.25em] uppercase"
          >
            Add bundle
          </button>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-20 border-t border-[var(--border)]">
        <h2 className="text-3xl md:text-4xl mb-8">Customer reviews</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Layla M.", text: "Genuinely obsessed. The finish is unreal." },
            { name: "Sara T.", text: "Wears all day, doesn't budge. Repurchasing." },
            { name: "Aisha K.", text: "The packaging alone is worth it. Formula is even better." },
          ].map((r) => (
            <figure key={r.name} className="border border-[var(--border)] p-6">
              <div className="flex gap-0.5 text-[var(--caramel)] mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <blockquote className="text-sm leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-4 text-xs text-[var(--muted-foreground)]">— {r.name}, verified buyer</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-20 border-t border-[var(--border)]">
          <h2 className="text-3xl md:text-4xl mb-10">You may also love</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
