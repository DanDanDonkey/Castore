import Link from "next/link";
import MorphicNavbar from "@/components/kokonutui/morphic-navbar";
import { primaryNav } from "@/content/nav";

export function SiteHeader() {
  return (
    <header className="border-b border-grey-200 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
        <Link
          href="/"
          className="font-mono text-xs tracking-[0.18em] text-ink uppercase"
        >
          Castore
        </Link>
        <MorphicNavbar items={primaryNav} className="w-full sm:w-auto" />
      </div>
    </header>
  );
}
