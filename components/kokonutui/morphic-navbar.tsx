"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export type NavItem = {
  name: string;
};

type MorphicNavbarProps = {
  items: Record<string, NavItem>;
  className?: string;
};

function isActiveLink(pathname: string, path: string) {
  if (path === "/") {
    return pathname === "/";
  }
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function MorphicNavbar({ items, className }: MorphicNavbarProps) {
  const pathname = usePathname();
  const entries = Object.entries(items);

  return (
    <nav aria-label="Primary" className={cn("min-w-0", className)}>
      <div className="flex justify-center sm:justify-end">
        <div className="glass flex max-w-full items-stretch overflow-x-auto rounded-xl overscroll-x-contain">
          {entries.map(([path, { name }], index) => {
            const isActive = isActiveLink(pathname, path);
            const prevPath = index > 0 ? entries[index - 1][0] : null;
            const nextPath =
              index < entries.length - 1 ? entries[index + 1][0] : null;
            const isFirst = index === 0;
            const isLast = index === entries.length - 1;

            return (
              <Link
                key={path}
                href={path}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex shrink-0 items-center justify-center bg-ink px-2.5 py-1.5 text-xs text-paper transition-all duration-300 ease-castore sm:px-4 sm:text-sm",
                  "motion-reduce:transition-none",
                  "focus-visible:z-10",
                  isActive
                    ? "mx-1.5 rounded-xl font-semibold sm:mx-2"
                    : cn(
                        (isFirst ||
                          (prevPath && isActiveLink(pathname, prevPath))) &&
                          "rounded-l-xl",
                        (isLast ||
                          (nextPath && isActiveLink(pathname, nextPath))) &&
                          "rounded-r-xl",
                      ),
                )}
              >
                {name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default MorphicNavbar;
