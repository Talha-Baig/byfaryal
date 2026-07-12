import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "../lib/cart";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { CartDrawer } from "../components/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl">404</h1>
        <p className="mt-4 text-[var(--muted-foreground)]">This page has wandered off.</p>
        <Link to="/" className="inline-block mt-6 bg-[var(--ink)] text-[var(--cream)] px-6 py-3 text-xs tracking-[0.25em] uppercase">Back home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl">Something went wrong</h1>
        <p className="mt-3 text-sm text-[var(--muted-foreground)]">Please try again in a moment.</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 bg-[var(--ink)] text-[var(--cream)] px-6 py-3 text-xs tracking-[0.25em] uppercase">Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "byfaryal — Modern Beauty Essentials" },
      { name: "description", content: "Cruelty-free lips, face, eyes and tools. Formulated for real skin, made to move with your daily ritual." },
      { property: "og:title", content: "byfaryal — Modern Beauty Essentials" },
      { property: "og:description", content: "Cruelty-free lips, face, eyes and tools. Formulated for real skin, made to move with your daily ritual." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "byfaryal — Modern Beauty Essentials" },
      { name: "twitter:description", content: "Cruelty-free lips, face, eyes and tools. Formulated for real skin, made to move with your daily ritual." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/07fa0d6c-813a-4374-84c6-ced72fed5fbd/id-preview-0011faf6--8b2bc29b-335b-4aab-9939-8a5ae9990fd6.lovable.app-1783888577448.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/07fa0d6c-813a-4374-84c6-ced72fed5fbd/id-preview-0011faf6--8b2bc29b-335b-4aab-9939-8a5ae9990fd6.lovable.app-1783888577448.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-[var(--cream)]">
          <Header />
          <main className="flex-1"><Outlet /></main>
          <Footer />
          <CartDrawer />
        </div>
      </CartProvider>
    </QueryClientProvider>
  );
}
