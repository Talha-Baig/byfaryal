import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({ meta: [{ title: "Your Bag — byfaryal" }, { name: "description", content: "Review your bag." }] }),
});

function CartPage() {
  const { detailed, updateQty, remove, subtotal } = useCart();
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 8;

  return (
    <div className="mx-auto max-w-[1200px] px-5 lg:px-10 py-16 lg:py-20">
      <h1 className="text-5xl md:text-6xl mb-10">Your bag</h1>
      {detailed.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg mb-6 text-[var(--muted-foreground)]">Your bag is empty.</p>
          <Link to="/collections/$slug" params={{ slug: "all" }} className="bg-[var(--ink)] text-[var(--cream)] px-8 py-4 text-xs tracking-[0.25em] uppercase">Start shopping</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_380px] gap-12">
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {detailed.map((item) => (
              <div key={item.slug + item.variant} className="grid grid-cols-[120px_1fr] gap-6 py-6">
                <div className="aspect-square bg-[var(--sand)] overflow-hidden"><img src={item.product.image} alt="" className="w-full h-full object-cover" /></div>
                <div className="min-w-0 flex flex-col">
                  <div className="flex justify-between gap-4">
                    <div className="min-w-0">
                      <Link to="/products/$slug" params={{ slug: item.slug }} className="text-lg leading-tight hover:underline">{item.product.name}</Link>
                      <p className="text-sm text-[var(--muted-foreground)] mt-1">{item.variant}</p>
                    </div>
                    <p className="font-medium shrink-0">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div className="flex items-center border border-[var(--border)]">
                      <button onClick={() => updateQty(item.slug, item.variant, item.quantity - 1)} className="p-2"><Minus className="h-3.5 w-3.5" /></button>
                      <span className="px-3 text-sm">{item.quantity}</span>
                      <button onClick={() => updateQty(item.slug, item.variant, item.quantity + 1)} className="p-2"><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                    <button onClick={() => remove(item.slug, item.variant)} className="text-xs text-[var(--muted-foreground)] flex items-center gap-1 hover:text-[var(--ink)]">
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="bg-[var(--sand)] p-8 h-fit">
            <h2 className="text-2xl mb-6">Order summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-[var(--muted-foreground)]">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted-foreground)]">Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between pt-3 border-t border-[var(--espresso)]/20 text-base"><span>Total</span><span className="font-medium">${(subtotal + shipping).toFixed(2)}</span></div>
            </div>
            <Link to="/checkout" className="mt-6 block text-center bg-[var(--ink)] text-[var(--cream)] py-4 text-xs tracking-[0.25em] uppercase">Checkout</Link>
            <Link to="/collections/$slug" params={{ slug: "all" }} className="mt-3 block text-center text-xs tracking-[0.2em] uppercase underline underline-offset-4">Continue shopping</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
