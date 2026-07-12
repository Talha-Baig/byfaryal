import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Leaf, Sparkles, ShieldCheck, Truck, Plus, Minus, Star } from "lucide-react";
import { useState } from "react";
import { products, collections } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import hero from "@/assets/hero-lifestyle.jpg";
import model from "@/assets/model-portrait.jpg";
import flatlay from "@/assets/lifestyle-flatlay.jpg";
import ingredients from "@/assets/ingredients.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const bestSellers = products.filter((p) => p.bestSeller);

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-[var(--sand)]">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16 lg:py-28">
          <div className="order-2 lg:order-1">
            <span className="eyebrow text-[var(--cocoa)]">The Velvet Edit · New Season</span>
            <h1 className="mt-5 text-5xl md:text-6xl lg:text-7xl leading-[1.05]">
              Beauty, refined by <em className="text-[var(--cocoa)] not-italic">ritual</em>.
            </h1>
            <p className="mt-6 text-lg text-[var(--muted-foreground)] max-w-md leading-relaxed">
              Clean formulas and heirloom-quality tools designed to elevate your everyday. Because ordinary isn't your thing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/collections/$slug" params={{ slug: "all" }} className="bg-[var(--ink)] text-[var(--cream)] px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-[var(--espresso)]">
                Shop the edit
              </Link>
              <Link to="/collections/$slug" params={{ slug: "lips" }} className="border border-[var(--ink)] px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-[var(--ink)] hover:text-[var(--cream)]">
                Explore lips
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-[var(--muted-foreground)]">
              <div className="flex items-center gap-1 text-[var(--caramel)]">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <span>4.9 average · 3,200+ verified reviews</span>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/5] overflow-hidden bg-[var(--espresso)]">
              <img src={hero} alt="Signature ritual" width={1600} height={1200} className="w-full h-full object-cover" />
            </div>
            <div className="hidden lg:block absolute -bottom-8 -left-8 bg-[var(--cream)] p-6 max-w-[240px] shadow-xl">
              <p className="eyebrow text-[var(--cocoa)]">Cult favorite</p>
              <p className="mt-2 text-lg leading-tight">Velvet Shine Lip Gloss</p>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">Mirror finish · non-sticky</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-20 lg:py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="eyebrow text-[var(--cocoa)]">Curated collections</span>
            <h2 className="mt-3 text-4xl md:text-5xl">Shop by category</h2>
          </div>
          <Link to="/collections/$slug" params={{ slug: "all" }} className="hidden md:inline-flex items-center gap-2 text-sm underline underline-offset-4">
            View all <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {collections.filter((c) => c.slug !== "all").map((c, i) => {
            const p = products.find((p) => p.collection === c.slug)!;
            return (
              <Link key={c.slug} to="/collections/$slug" params={{ slug: c.slug }} className="group relative aspect-[3/4] overflow-hidden bg-[var(--sand)]">
                <img src={p.image} alt={c.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/70 via-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-[var(--cream)]">
                  <span className="eyebrow opacity-80">0{i + 1}</span>
                  <h3 className="text-2xl mt-1">{c.name}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="bg-[var(--espresso)] text-[var(--cream)]">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-20 grid lg:grid-cols-[1fr_auto] items-center gap-8">
          <div>
            <span className="eyebrow text-[var(--caramel)]">Complete your ritual</span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl max-w-2xl">Discover the Signature Set — six essentials, one heirloom case.</h2>
          </div>
          <Link to="/products/$slug" params={{ slug: "signature-brush-set" }} className="border border-[var(--caramel)] text-[var(--caramel)] px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-[var(--caramel)] hover:text-[var(--ink)] whitespace-nowrap">
            Shop the set
          </Link>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-20 lg:py-28">
        <div className="text-center mb-12">
          <span className="eyebrow text-[var(--cocoa)]">Loved by thousands</span>
          <h2 className="mt-3 text-4xl md:text-5xl">Best sellers</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6">
          {bestSellers.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* TRUST / BENEFITS */}
      <section className="bg-[var(--sand)]">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {[
              { Icon: Leaf, title: "Clean formulas", copy: "Free from parabens, sulfates and phthalates." },
              { Icon: ShieldCheck, title: "Dermatologist tested", copy: "Every product, rigorously reviewed." },
              { Icon: Sparkles, title: "Cruelty-free", copy: "Never tested on animals. Always kind." },
              { Icon: Truck, title: "Free shipping $75+", copy: "Signature gift wrap included." },
            ].map((t) => (
              <div key={t.title} className="text-center lg:text-left">
                <t.Icon className="h-6 w-6 mx-auto lg:mx-0 text-[var(--cocoa)]" />
                <h3 className="mt-3 text-lg">{t.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--muted-foreground)] leading-relaxed">{t.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL SPLIT */}
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="aspect-[4/5] overflow-hidden bg-[var(--sand)]">
          <img src={model} alt="Editorial portrait" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div>
          <span className="eyebrow text-[var(--cocoa)]">Our promise</span>
          <h2 className="mt-4 text-4xl md:text-5xl leading-[1.1]">Formulated to celebrate the skin you're in.</h2>
          <p className="mt-6 text-[var(--muted-foreground)] leading-relaxed text-lg">
            Every byfaryal formula is built on three principles — respect the skin barrier, honor the ingredients, and deliver a finish you can feel proud of. From velvet lip gloss to airbrush powders, we obsess so your routine feels effortless.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6">
            {[
              ["3,200+", "5-star reviews"],
              ["24", "Signature shades"],
              ["100%", "Cruelty-free"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="text-3xl text-[var(--cocoa)]">{n}</p>
                <p className="text-xs text-[var(--muted-foreground)] mt-1 tracking-wider uppercase">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT GRID – NEW */}
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 pb-20 lg:pb-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="eyebrow text-[var(--cocoa)]">Just landed</span>
            <h2 className="mt-3 text-4xl md:text-5xl">New arrivals</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 lg:gap-x-6">
          {products.slice(0, 3).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* INGREDIENT SPLIT */}
      <section className="bg-[var(--ink)] text-[var(--cream)]">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="eyebrow text-[var(--caramel)]">Ingredient story</span>
            <h2 className="mt-4 text-4xl md:text-5xl">Golden botanicals, thoughtfully sourced.</h2>
            <p className="mt-6 text-[var(--cream)]/70 leading-relaxed text-lg">
              We partner with growers who share our standards for purity and traceability. Each active is chosen for what it does, and left out when it doesn't earn its place.
            </p>
            <Link to="/collections/$slug" params={{ slug: "all" }} className="inline-block mt-8 border border-[var(--caramel)] text-[var(--caramel)] px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-[var(--caramel)] hover:text-[var(--ink)]">
              Explore ingredients
            </Link>
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img src={ingredients} alt="Ingredients" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-20 lg:py-28">
        <div className="text-center mb-14">
          <span className="eyebrow text-[var(--cocoa)]">The community</span>
          <h2 className="mt-3 text-4xl md:text-5xl">What people are saying</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Amelia R.", product: "Velvet Shine Lip Gloss", text: "Genuinely the most non-sticky gloss I've tried. Wears beautifully alone or layered over lipstick." },
            { name: "Priya S.", product: "Signature Brush Set", text: "The brushes feel expensive. The case makes travel actually easy. Worth every dollar." },
            { name: "Noor K.", product: "Soft Matte Compact Powder", text: "Sets my makeup without settling into fine lines. I've repurchased twice already." },
          ].map((r) => (
            <figure key={r.name} className="bg-[var(--sand)] p-8">
              <div className="flex gap-1 text-[var(--caramel)] mb-4">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="text-lg leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm">
                <p className="font-medium">{r.name}</p>
                <p className="text-[var(--muted-foreground)] text-xs mt-0.5">Verified · {r.product}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[var(--sand)]">
        <div className="mx-auto max-w-4xl px-5 lg:px-10 py-20 lg:py-28">
          <div className="text-center mb-12">
            <span className="eyebrow text-[var(--cocoa)]">Good to know</span>
            <h2 className="mt-3 text-4xl md:text-5xl">Frequently asked</h2>
          </div>
          <FAQList />
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow text-[var(--cocoa)]">Join the list</span>
            <h2 className="mt-3 text-4xl md:text-5xl">15% off your first order.</h2>
            <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
              Get early access to new launches, ritual guides and members-only offers.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thanks — welcome to the list."); }} className="mt-6 flex gap-0 max-w-lg border border-[var(--ink)]">
              <input type="email" required placeholder="your@email.com" className="flex-1 bg-transparent px-4 py-4 text-sm outline-none placeholder:text-[var(--muted-foreground)]" />
              <button className="bg-[var(--ink)] text-[var(--cream)] px-6 text-xs tracking-[0.2em] uppercase">Subscribe</button>
            </form>
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img src={flatlay} alt="Ritual" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}

function FAQList() {
  const faqs = [
    { q: "Are your products cruelty-free?", a: "Always. We never test on animals, and we source from suppliers with the same commitment." },
    { q: "How fast is shipping?", a: "Domestic orders ship within 1–2 business days. Delivery is typically 3–5 business days. Complimentary shipping on orders over $75." },
    { q: "What's your return policy?", a: "We accept returns of unused product within 30 days of delivery. Reach out to hello@byfaryal for a prepaid label." },
    { q: "Are formulas suitable for sensitive skin?", a: "Yes — every product is dermatologist tested and formulated without common irritants like parabens, sulfates and phthalates." },
    { q: "Do you ship internationally?", a: "We currently ship to the US, Canada, UK, EU and Australia, with more markets rolling out this year." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[var(--espresso)]/20 border-y border-[var(--espresso)]/20">
      {faqs.map((f, i) => (
        <div key={i}>
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between text-left py-5">
            <span className="text-lg md:text-xl">{f.q}</span>
            {open === i ? <Minus className="h-5 w-5 shrink-0" /> : <Plus className="h-5 w-5 shrink-0" />}
          </button>
          {open === i && <p className="pb-5 text-[var(--muted-foreground)] leading-relaxed max-w-3xl">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
