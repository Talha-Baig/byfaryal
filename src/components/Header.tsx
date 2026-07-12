import { Link, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png.asset.json";
import { useCart } from "@/lib/cart";
import { collections } from "@/lib/products";

export function AnnouncementBar() {
  const items = [
    "Complimentary shipping on orders over $75",
    "Signature gift wrap on every order",
    "New arrivals — the Velvet edit is here",
    "Cruelty-free · Dermatologist tested",
  ];
  const loop = [...items, ...items];
  return (
    <div className="bg-[var(--ink)] text-[var(--cream)] overflow-hidden">
      <div className="flex marquee whitespace-nowrap py-2.5 text-[11px] tracking-[0.22em] uppercase">
        {loop.map((t, i) => (
          <span key={i} className="mx-8 shrink-0 opacity-80">✦ {t}</span>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const { count, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const nav = collections.filter((c) => c.slug !== "all");

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      navigate({ to: "/search", search: { q: q.trim() } });
      setSearch(false);
    }
  };

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 bg-[var(--cream)]/95 backdrop-blur border-b border-[var(--border)]">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
          <div className="grid grid-cols-[auto_1fr_auto] items-center h-22 lg:h-28 gap-4">
            <div className="flex items-center gap-2">
              <button className="lg:hidden -ml-2 p-2" onClick={() => setMobile(true)} aria-label="Menu">
                <Menu className="h-5 w-5" />
              </button>
              <nav className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.15em] uppercase">
                <Link to="/" className="hover:text-[var(--cocoa)]">Home</Link>
                <Link to="/collections/$slug" params={{ slug: "all" }} className="hover:text-[var(--cocoa)]">Shop</Link>
                {nav.map((c) => (
                  <Link key={c.slug} to="/collections/$slug" params={{ slug: c.slug }} className="hover:text-[var(--cocoa)]">
                    {c.name}
                  </Link>
                ))}
              </nav>
            </div>

            <Link to="/" className="justify-self-center min-w-0">
              <img src={logo.url} alt="byfaryal" className="h-14 lg:h-18 w-auto max-w-full" />
            </Link>

            <div className="flex items-center gap-1 lg:gap-2 justify-self-end">
              <button onClick={() => setSearch(true)} className="p-2 hover:text-[var(--cocoa)]" aria-label="Search">
                <Search className="h-5 w-5" />
              </button>
              <Link to="/account" className="hidden lg:inline-flex p-2 hover:text-[var(--cocoa)]" aria-label="Account">
                <User className="h-5 w-5" />
              </Link>
              <button onClick={() => setOpen(true)} className="relative p-2 hover:text-[var(--cocoa)]" aria-label="Cart">
                <ShoppingBag className="h-5 w-5" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[var(--caramel)] text-[var(--ink)] text-[10px] rounded-full h-4 min-w-4 px-1 grid place-items-center font-semibold">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {search && (
        <div className="fixed inset-0 z-50 bg-[var(--ink)]/60 backdrop-blur-sm" onClick={() => setSearch(false)}>
          <div className="bg-[var(--cream)] p-6 lg:p-10" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={onSearch} className="mx-auto max-w-3xl flex items-center gap-4 border-b border-[var(--espresso)] pb-4">
              <Search className="h-5 w-5 text-[var(--espresso)]" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products, ingredients, rituals…"
                className="flex-1 bg-transparent text-2xl lg:text-3xl font-[var(--font-display)] outline-none placeholder:text-[var(--muted-foreground)]"
              />
              <button type="button" onClick={() => setSearch(false)}>
                <X className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {mobile && (
        <div className="fixed inset-0 z-50 bg-[var(--ink)]/60" onClick={() => setMobile(false)}>
          <aside className="bg-[var(--cream)] w-[85%] max-w-sm h-full p-6 flex flex-col gap-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <img src={logo.url} alt="byfaryal" className="h-12 w-auto max-w-full" />
              <button onClick={() => setMobile(false)}><X className="h-5 w-5" /></button>
            </div>
            <nav className="flex flex-col gap-4 text-lg">
              <Link to="/" onClick={() => setMobile(false)}>Home</Link>
              <Link to="/collections/$slug" params={{ slug: "all" }} onClick={() => setMobile(false)}>Shop All</Link>
              {nav.map((c) => (
                <Link key={c.slug} to="/collections/$slug" params={{ slug: c.slug }} onClick={() => setMobile(false)}>{c.name}</Link>
              ))}
              <Link to="/account" onClick={() => setMobile(false)}>Account</Link>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
