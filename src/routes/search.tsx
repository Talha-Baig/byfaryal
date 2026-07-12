import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/search")({
  validateSearch: z.object({ q: z.string().optional().default("") }),
  component: SearchPage,
  head: () => ({ meta: [{ title: "Search — byfaryal" }, { name: "description", content: "Search products." }] }),
});

function SearchPage() {
  const { q } = Route.useSearch();
  const query = q.toLowerCase().trim();
  const results = query
    ? products.filter((p) =>
        [p.name, p.tagline, p.description, p.collection, ...p.variants].join(" ").toLowerCase().includes(query),
      )
    : [];

  return (
    <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-20">
      <span className="eyebrow text-[var(--cocoa)]">Search results</span>
      <h1 className="mt-3 text-4xl md:text-5xl">
        {query ? <>Results for &ldquo;{q}&rdquo;</> : "Search products"}
      </h1>
      <p className="mt-3 text-[var(--muted-foreground)]">{query ? `${results.length} products found` : "Type in the search bar above to find products."}</p>

      {results.length > 0 ? (
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6">
          {results.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      ) : query ? (
        <div className="mt-16 text-center">
          <p className="text-[var(--muted-foreground)]">No products matched your search. Try another term.</p>
          <Link to="/collections/$slug" params={{ slug: "all" }} className="mt-6 inline-block underline">Browse all products</Link>
        </div>
      ) : null}
    </div>
  );
}
