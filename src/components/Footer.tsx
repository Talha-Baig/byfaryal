import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";
import logo from "@/assets/logo.png.asset.json";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)] mt-24">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img src={logo.url} alt="byfaryal" className="h-10 w-auto brightness-125" />
            <p className="mt-6 text-sm text-[var(--cream)]/70 max-w-sm leading-relaxed">
              Modern beauty essentials designed with intention. Formulated for real skin, made to move with your daily ritual.
            </p>
            <div className="flex gap-3 mt-6">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 grid place-items-center border border-[var(--cream)]/20 rounded-full hover:border-[var(--caramel)] hover:text-[var(--caramel)] transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Shop", links: [["All Products", "/collections/all"], ["Lips", "/collections/lips"], ["Face", "/collections/face"], ["Eyes", "/collections/eyes"], ["Tools", "/collections/tools"]] },
            { title: "Support", links: [["Contact", "#"], ["Shipping", "#"], ["Returns", "#"], ["FAQ", "#"], ["Track order", "#"]] },
            { title: "Company", links: [["Our story", "#"], ["Ingredients", "#"], ["Journal", "#"], ["Ambassadors", "#"], ["Wholesale", "#"]] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="eyebrow text-[var(--caramel)]">{col.title}</h4>
              <ul className="mt-5 space-y-3 text-sm text-[var(--cream)]/80">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("/") ? (
                      <Link to={href} className="hover:text-[var(--caramel)]">{label}</Link>
                    ) : (
                      <a href={href} className="hover:text-[var(--caramel)]">{label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--cream)]/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-[var(--cream)]/50">
          <p>© {new Date().getFullYear()} byfaryal. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
