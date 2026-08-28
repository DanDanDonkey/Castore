import Link from "next/link";

const nav = [
  { href: "/impact", label: "Impact" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-grey-200 bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-mono text-xs tracking-[0.18em] text-ink uppercase"
        >
          Castore
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-grey-600 transition-colors hover:text-electric-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
