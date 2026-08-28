import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="max-w-3xl">
      <p className="font-mono text-xs tracking-[0.18em] text-electric uppercase">
        {eyebrow}
      </p>
      <h1 className="font-display mt-4 text-3xl text-ink sm:text-4xl">{title}</h1>
      {children ? <div className="mt-6 text-grey-600">{children}</div> : null}
    </header>
  );
}
