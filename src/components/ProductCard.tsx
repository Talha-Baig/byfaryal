import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="group flex flex-col">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="relative block bg-[var(--sand)] overflow-hidden aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.new && <span className="bg-[var(--cream)] text-[10px] tracking-[0.2em] uppercase px-2.5 py-1">New</span>}
          {product.bestSeller && <span className="bg-[var(--caramel)] text-[var(--ink)] text-[10px] tracking-[0.2em] uppercase px-2.5 py-1">Best Seller</span>}
          {product.compareAt && <span className="bg-[var(--espresso)] text-[var(--cream)] text-[10px] tracking-[0.2em] uppercase px-2.5 py-1">Save ${product.compareAt - product.price}</span>}
        </div>
        <button
          onClick={(e) => { e.preventDefault(); add(product.slug, product.variants[0]); }}
          className="absolute bottom-0 left-0 right-0 bg-[var(--ink)] text-[var(--cream)] py-3 text-[11px] tracking-[0.25em] uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300"
        >
          Quick add
        </button>
      </Link>
      <div className="pt-4 pb-2">
        <div className="flex items-center gap-1 mb-2 text-[var(--caramel)]">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-current" />
          ))}
          <span className="ml-1 text-[11px] text-[var(--muted-foreground)]">{product.rating} ({product.reviews})</span>
        </div>
        <Link to="/products/$slug" params={{ slug: product.slug }}>
          <h3 className="text-lg leading-snug">{product.name}</h3>
        </Link>
        <p className="text-xs text-[var(--muted-foreground)] mt-1">{product.tagline}</p>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-sm font-medium">${product.price}</span>
          {product.compareAt && <span className="text-xs text-[var(--muted-foreground)] line-through">${product.compareAt}</span>}
        </div>
      </div>
    </div>
  );
}
