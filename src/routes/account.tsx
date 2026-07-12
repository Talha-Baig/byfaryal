import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/account")({
  component: Account,
  head: () => ({ meta: [{ title: "Account — byfaryal" }] }),
});

function Account() {
  return (
    <div className="mx-auto max-w-md px-5 py-24 text-center">
      <h1 className="text-4xl md:text-5xl">Sign in</h1>
      <p className="mt-3 text-[var(--muted-foreground)]">Account features coming soon.</p>
      <Link to="/" className="mt-8 inline-block underline underline-offset-4">Back to shop</Link>
    </div>
  );
}
