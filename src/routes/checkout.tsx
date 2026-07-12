import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Lock } from "lucide-react";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  component: Checkout,
  head: () => ({ meta: [{ title: "Checkout — byfaryal" }, { name: "description", content: "Complete your order." }] }),
});

function Checkout() {
  const { detailed, subtotal, clear } = useCart();
  const [placed, setPlaced] = useState(false);
  const shipping = subtotal >= 75 ? 0 : 8;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clear();
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-lg text-center py-32 px-5">
        <h1 className="text-4xl md:text-5xl">Thank you.</h1>
        <p className="mt-4 text-[var(--muted-foreground)]">Your order has been received. A confirmation is on its way to your inbox.</p>
        <Link to="/" className="mt-8 inline-block bg-[var(--ink)] text-[var(--cream)] px-8 py-4 text-xs tracking-[0.25em] uppercase">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5 lg:px-10 py-12 lg:py-16">
      <h1 className="text-4xl md:text-5xl mb-10">Checkout</h1>
      <form onSubmit={submit} className="grid lg:grid-cols-[1fr_420px] gap-12">
        <div className="space-y-10">
          <section>
            <h2 className="text-xl mb-5">Contact</h2>
            <input required type="email" placeholder="Email" className="w-full border border-[var(--border)] px-4 py-3 bg-transparent" />
          </section>
          <section>
            <h2 className="text-xl mb-5">Shipping address</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <input required placeholder="First name" className="border border-[var(--border)] px-4 py-3 bg-transparent" />
              <input required placeholder="Last name" className="border border-[var(--border)] px-4 py-3 bg-transparent" />
              <input required placeholder="Address" className="sm:col-span-2 border border-[var(--border)] px-4 py-3 bg-transparent" />
              <input placeholder="Apt / suite (optional)" className="sm:col-span-2 border border-[var(--border)] px-4 py-3 bg-transparent" />
              <input required placeholder="City" className="border border-[var(--border)] px-4 py-3 bg-transparent" />
              <input required placeholder="State / Region" className="border border-[var(--border)] px-4 py-3 bg-transparent" />
              <input required placeholder="Postal code" className="border border-[var(--border)] px-4 py-3 bg-transparent" />
              <input required placeholder="Country" defaultValue="United States" className="border border-[var(--border)] px-4 py-3 bg-transparent" />
            </div>
          </section>
          <section>
            <h2 className="text-xl mb-5 flex items-center gap-2">Payment <Lock className="h-3.5 w-3.5 text-[var(--muted-foreground)]" /></h2>
            <div className="space-y-3">
              <input required placeholder="Card number" className="w-full border border-[var(--border)] px-4 py-3 bg-transparent" />
              <div className="grid grid-cols-2 gap-3">
                <input required placeholder="MM / YY" className="border border-[var(--border)] px-4 py-3 bg-transparent" />
                <input required placeholder="CVC" className="border border-[var(--border)] px-4 py-3 bg-transparent" />
              </div>
            </div>
            <p className="mt-4 text-xs text-[var(--muted-foreground)]">Demo checkout — no real payment is processed.</p>
          </section>
          <button type="submit" disabled={detailed.length === 0} className="w-full bg-[var(--ink)] text-[var(--cream)] py-4 text-xs tracking-[0.25em] uppercase disabled:opacity-40">
            Place order · ${total.toFixed(2)}
          </button>
        </div>

        <aside className="bg-[var(--sand)] p-8 h-fit lg:sticky lg:top-28">
          <h2 className="text-xl mb-6">Your order</h2>
          <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            {detailed.map((i) => (
              <div key={i.slug + i.variant} className="grid grid-cols-[56px_1fr_auto] gap-3 items-center">
                <div className="relative">
                  <div className="aspect-square bg-white overflow-hidden"><img src={i.product.image} alt="" className="w-full h-full object-cover" /></div>
                  <span className="absolute -top-1.5 -right-1.5 bg-[var(--espresso)] text-[var(--cream)] text-[10px] rounded-full h-5 w-5 grid place-items-center">{i.quantity}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm truncate">{i.product.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{i.variant}</p>
                </div>
                <p className="text-sm">${(i.product.price * i.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-[var(--espresso)]/20 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-[var(--muted-foreground)]">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--muted-foreground)]">Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between"><span className="text-[var(--muted-foreground)]">Estimated tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between pt-3 border-t border-[var(--espresso)]/20 text-base"><span>Total</span><span className="font-medium">${total.toFixed(2)}</span></div>
          </div>
        </aside>
      </form>
    </div>
  );
}
