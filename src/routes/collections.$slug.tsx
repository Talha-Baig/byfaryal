import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { collections, getByCollection } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/collections/$slug")({
  component: CollectionPage,
  loader: ({ params }) => {
    const col = collections.find((c) => c.slug === params.slug);
    if (!col) throw notFound();
    return { col, products: getByCollection(params.slug) };
  },
  head: ({ params }) => {
    const c = collections.find((c) => c.slug === params.slug);
    const name = c?.name ?? "Shop";
    return {
      meta: [
        { title: `${name} — byfaryal` },
        { name: "description", content: `Explore our ${name.toLowerCase()} collection at byfaryal.` },
        { property: "og:title", content: `${name} — byfaryal` },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-lg text-center py-32 px-5">
      <h1 className="text-4xl">Collection not found</h1>
      <Link to="/collections/$slug" params={{ slug: "all" }} className="mt-6 inline-block underline">Browse all products</Link>
    </div>
  ),
  errorComponent: () => <div className="py-32 text-center">Something went wrong.</div>,
});

function CollectionPage() {
  const { col, products } = Route.useLoaderData();
  const [sort, setSort] = useState("featured");
  const sorted = [...products].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div>
      <section className="bg-[var(--sand)]">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-20">
          <nav className="text-xs tracking-wider uppercase text-[var(--muted-foreground)] flex gap-2">
            <Link to="/">Home</Link><span>/</span><span>Shop</span><span>/</span><span className="text-[var(--ink)]">{col.name}</span>
          </nav>
          <h1 className="mt-4 text-5xl md:text-6xl">{col.name}</h1>
          <p className="mt-4 max-w-xl text-[var(--muted-foreground)]">Everyday essentials, formulated with intention. Shop the pieces our community can't stop wearing.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 py-10 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {collections.map((c) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                className={`px-4 py-2 text-xs tracking-[0.2em] uppercase border ${c.slug === col.slug ? "bg-[var(--ink)] text-[var(--cream)] border-[var(--ink)]" : "border-[var(--border)] hover:border-[var(--ink)]"}`}
              >
                {c.name}
              </Link>
            ))}
          </div>
          <div className="relative">
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="appearance-none border border-[var(--border)] pl-4 pr-10 py-2 text-sm bg-transparent">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown className="h-4 w-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6">
          {sorted.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </div>
  );
}
