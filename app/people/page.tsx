import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { committee2026_27, currentCommitteeYear } from "@/content/people/2026-27";
import { alumni } from "@/content/people/alumni";

export const metadata: Metadata = {
  title: "People",
  description: `The ${currentCommitteeYear} Castore committee.`,
};

export default function PeoplePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <PageIntro
        eyebrow="People"
        title={`${currentCommitteeYear} committee`}
      >
        <p>
          Leadership names from the 2025 Impact Report. LinkedIn URLs stay off
          this page until each profile is checked. The previous site reused one
          URL for several people.
        </p>
      </PageIntro>

      <section className="mt-16">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-grey-200 bg-grey-200 sm:grid-cols-2 lg:grid-cols-3">
          {committee2026_27.map((person) => (
            <li key={person.name} className="bg-paper px-5 py-8">
              <p className="font-mono text-xs text-electric">{person.role}</p>
              <h2 className="mt-3 text-lg text-ink">{person.name}</h2>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="text-lg text-ink">Alumni</h2>
        <p className="mt-3 max-w-2xl text-sm text-grey-600">
          {alumni.length === 0
            ? "Alumni by year will be added once names and LinkedIn URLs are transcribed from the current site against real profiles."
            : null}
        </p>
      </section>
    </div>
  );
}
