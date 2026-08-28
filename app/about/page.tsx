import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SourceNote } from "@/components/source-note";
import { facts } from "@/content/facts";

export const metadata: Metadata = {
  title: "About",
  description:
    "Castore Consulting is the LSE student consultancy. Founded in 2018. Pro bono work, held by a small commitment fee.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <PageIntro
        eyebrow="About"
        title="A student consultancy at the London School of Economics."
      >
        <p>
          Castore is part of LSESU. We work with start-ups and VC funds. The
          work is pro bono. A small commitment fee holds the engagement.
        </p>
      </PageIntro>

      <section className="mt-16">
        <h2 className="text-lg text-ink">Since founding</h2>
        <p className="mt-6 font-display text-3xl text-ink sm:text-4xl">
          {facts.founded.value}
        </p>
        <SourceNote source={facts.founded.source} />
      </section>

      <section className="surface-ink mt-20 rounded-2xl px-6 py-12 sm:px-10">
        <h2 className="font-display text-2xl">The founder letter</h2>
        <p className="mt-4 max-w-2xl text-peri-200">
          The Impact Report carries a founder letter. It will sit here once it
          is transcribed from a clean export of the PDF, without the internal
          editing overlay.
        </p>
      </section>
    </div>
  );
}
