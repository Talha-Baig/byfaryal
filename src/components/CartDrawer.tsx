import { Link } from "@tanstack/react-router";
import { X, Minus, Plus } from "lucide-react";
import { useCart } from "@/lib/cart";

export function CartDrawer() {
  const { open, setOpen, detailed, updateQty, remove, subtotal, count } = useCart();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" onClick={() => setOpen(false)}>
      <div className="absolute inset-0 bg-[var(--ink)]/50 backdrop-blur-sm" />
      <aside
        className="absolute right-0 top-0 h-full w-full sm:w-[440px] bg-[var(--cream)] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <h3 className="text-2xl">Your bag <span className="text-sm text-[var(--muted-foreground)]">({count})</span></h3>
          <button onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
        </div>

        {detailed.length === 0 ? (
          <div className="flex-1 grid place-items-center p-8 text-center">
            <div>
              <p className="text-lg mb-2">Your bag is empty</p>
              <p className="text-sm text-[var(--muted-foreground)] mb-6">Let's find something you'll love.</p>
              <button onClick={() => setOpen(false)} className="bg-[var(--ink)] text-[var(--cream)] px-8 py-3 text-xs tracking-[0.2em] uppercase">
                Continue shopping
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {detailed.map((item) => (
                <div key={item.slug + item.variant} className="grid grid-cols-[88px_1fr] gap-4">
                  <div className="aspect-square bg-[var(--sand)] overflow-hidden">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex justify-between gap-2">
                      <p className="font-medium leading-tight">{item.product.name}</p>
                      <button onClick={() => remove(item.slug, item.variant)} className="text-xs underline text-[var(--muted-foreground)] shrink-0">Remove</button>
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)] mt-1">{item.variant}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[var(--border)]">
                        <button onClick={() => updateQty(item.slug, item.variant, item.quantity - 1)} className="p-1.5"><Minus className="h-3 w-3" /></button>
                        <span className="px-3 text-sm">{item.quantity}</span>
                        <button onClick={() => updateQty(item.slug, item.variant, item.quantity + 1)} className="p-1.5"><Plus className="h-3 w-3" /></button>
                      </div>
                      <p className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--border)] p-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted-foreground)]">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-[var(--muted-foreground)]">Shipping & taxes calculated at checkout.</p>
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className="block text-center bg-[var(--ink)] text-[var(--cream)] py-4 text-xs tracking-[0.25em] uppercase hover:bg-[var(--espresso)]"
              >
                Checkout
              </Link>
              <Link
                to="/cart"
                onClick={() => setOpen(false)}
                className="block text-center border border-[var(--ink)] py-4 text-xs tracking-[0.25em] uppercase hover:bg-[var(--ink)] hover:text-[var(--cream)]"
              >
                View bag
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
