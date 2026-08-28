import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-grey-200 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-grey-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© 2026 Castore Consulting. LSESU.</p>
        <Link href="/styleguide" className="text-electric-2 hover:underline">
          Styleguide
        </Link>
      </div>
    </footer>
  );
}
