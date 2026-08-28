import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { partnerTypes, partners } from "@/content/partnerships";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Castore partners with think-cell, 180 Degrees Consulting, and LSE SU VC Society.",
};

export default function PartnershipsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <PageIntro
        eyebrow="Partnerships"
        title="Tools, sister consultancies, and societies on campus."
      >
        <p>
          Named partners from the current public site and the 2025 Impact
          Report. An enquiry form comes later, once the data layer is cleared.
        </p>
      </PageIntro>

      <section className="mt-16">
        <h2 className="text-lg text-ink">Partner types</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-grey-200 bg-grey-200 sm:grid-cols-3">
          {partnerTypes.map((type, index) => (
            <li key={type.title} className="bg-paper px-5 py-8">
              <p className="font-mono text-xs text-electric">0{index + 1}</p>
              <h3 className="mt-3 text-lg text-ink">{type.title}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="text-lg text-ink">Current partners</h2>
        <ul className="mt-8 divide-y divide-grey-200 border-y border-grey-200">
          {partners.map((partner) => (
            <li key={partner.name} className="py-5 text-lg text-ink">
              {partner.name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
