import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ConstituencyList } from "@/components/shared/ConstituencyList";
import { CountdownBand } from "@/components/shared/CountdownBand";
import { CTABand } from "@/components/shared/CTABand";
import { BeadBand } from "@/components/brand/BeadBand";
import { Lockup } from "@/components/brand/Lockup";
import { ShieldEmblem } from "@/components/brand/ShieldEmblem";
import { ShieldMark } from "@/components/brand/ShieldMark";
import { FramedLandscape } from "@/components/shared/FramedLandscape";
import { EntryCard } from "@/components/shared/EntryCard";
import { PriorityCard } from "@/components/shared/PriorityCard";
import { SplitHeadline } from "@/components/shared/SplitHeadline";
import { StatCard } from "@/components/shared/StatCard";
import { Timeline } from "@/components/shared/Timeline";
import { Button } from "@/components/ui/button";
import { stats } from "@/data/record/stats";
import { commitments } from "@/data/second-term/commitments";

export const metadata: Metadata = { title: "Styleguide", robots: { index: false, follow: false } };

const swatches = [
  ["bg-green-deep", "Ngao Green #0b4f2e · headings, dark bands", "text-white"],
  ["bg-green", "UDA Green #0b7a3b · links, icons", "text-white"],
  ["bg-yellow", "UDA Yellow #ffc20e · highlights, buttons", "text-ink"],
  ["bg-bead", "Bead Red #b23a2e · labels, thin edges", "text-white"],
  ["bg-ink", "Ink #141a16 · body text", "text-white"],
  ["bg-white", "White #ffffff · background", ""],
  ["bg-yellow-deep", "yellow-deep #e0a800 · pressed", "text-ink"],
  ["bg-soft", "mist #f4f6f1 · cards", ""],
  ["bg-muted", "muted #4f5b53 · secondary text", "text-white"],
  ["bg-rule", "rule #e3e8e1 · hairlines", ""],
];

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="t-eyebrow border-rule mb-6 border-b pb-2">{children}</h2>
);

/** Living reference for the design system (Phase 3). Not indexed. */
export default async function Styleguide({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pick = (ids: string[]) => ids.map((id) => stats.find((s) => s.id === id)!);
  return (
    <div className="space-y-20 py-12">
      <div className="shell space-y-20">
        <h1 className="t-display">Styleguide</h1>

        <section>
          <H>Colour</H>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {swatches.map(([bg, name, fg]) => (
              <li
                key={name}
                className={`${bg} ${fg} border-rule flex h-24 items-end border p-3 text-sm font-semibold`}
              >
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <H>Type: DM Serif Display + Manrope + Montserrat Black</H>
          <p className="t-display">Display 92</p>
          <p className="t-h1 mt-3">Heading 1</p>
          <p className="t-h2 mt-3">Heading 2</p>
          <p className="t-h3 mt-3">Heading 3</p>
          <span className="kicker-bar mt-6" aria-hidden />
          <p className="t-eyebrow mt-4">Kicker · Bomet County · 2022 · 2027</p>
          <p className="t-lead mt-3 max-w-[52ch]">
            Lead paragraph, Manrope, for the first lines under a headline.
          </p>
          <p className="t-h1 mt-6">
            Sauti Yetu. <span className="hl italic">Ngao Yetu.</span>
          </p>
          <p className="rally mt-4 text-2xl">#NgaoYaBomet · #SautiYetu</p>
          <p className="mt-3 max-w-[65ch]">
            Body text at 17px with a 1.6 line height and a 65-character measure.
          </p>
          <div className="mt-8">
            <SplitHeadline lines={["Five constituencies.", "One county."]} />
          </div>
        </section>

        <section>
          <H>Buttons (44px minimum)</H>
          <div className="flex flex-wrap gap-3">
            <Button>Donate (primary)</Button>
            <Button variant="secondary">See the record</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
          <div className="on-yellow mt-4 flex flex-wrap gap-3 p-6">
            <Button variant="onYellow">On yellow</Button>
          </div>
          <div className="band-green mt-4 flex flex-wrap gap-3 p-6">
            <Button variant="onGreen">On green</Button>
            <Button variant="outlineLight">Outline on green</Button>
          </div>
        </section>

        <section>
          <H>Landscape, framed (full colour, never tinted; no text on photos)</H>
          <FramedLandscape
            id="field-inspection"
            sizes="(min-width: 768px) 40rem, 92vw"
            className="max-w-2xl"
          />
        </section>

        <section>
          <H>Marks: emblem, simplified mark, lockups, beadwork band</H>
          <div className="flex flex-wrap items-end gap-8">
            <ShieldEmblem className="h-60 w-auto" />
            <div className="band-green p-6">
              <ShieldEmblem tone="white" className="h-60 w-auto" />
            </div>
            <ShieldMark className="h-16 w-8" />
          </div>
          <div className="mt-8 flex flex-wrap gap-6">
            <div className="border-rule border p-6">
              <Lockup withParty />
            </div>
            <div className="band-green p-6">
              <Lockup tone="dark" size="lg" />
            </div>
          </div>
          <BeadBand className="mt-8" />
          <p className="caption-bar mt-6">A caption beside a bead-red edge.</p>
        </section>

        <section>
          <H>EntryCard</H>
          <div className="grid gap-4 md:grid-cols-3">
            <EntryCard
              n="01"
              title="Who he is"
              body="From Ndamichonik Primary to the Senate."
              cta="The Story"
              href="/story"
            />
            <EntryCard
              n="02"
              title="The record"
              body="The Tea Bill, the Justice Committee, oversight."
              cta="The Record"
              href="/record"
            />
            <EntryCard
              n="03"
              title="What's next"
              body="Six draft priorities, each measurable."
              cta="Kazi Iendelee"
              href="/kazi-iendelee"
            />
          </div>
        </section>

        <section>
          <H>StatCard (visible source, as-of, WhatsApp share, count-up)</H>
          <div className="grid gap-4 md:grid-cols-3">
            {pick(["years-in-office", "bills-sponsored", "growers"]).map((s) => (
              <StatCard key={s.id} stat={s} />
            ))}
          </div>
        </section>

        <section>
          <H>PriorityCard (Draft badge)</H>
          <div className="grid gap-4 md:grid-cols-3">
            {commitments.slice(0, 3).map((c, i) => (
              <PriorityCard key={c.id} commitment={c} index={i} />
            ))}
          </div>
        </section>

        <section>
          <H>ConstituencyList</H>
          <ConstituencyList linked={false} />
        </section>
      </div>

      <section className="py-12">
        <div className="shell">
          <H>Timeline</H>
          <Timeline
            steps={[
              {
                id: "a",
                title: "Ndamichonik Primary",
                period: "1987–1995",
                sourceIds: ["parliament-profile"],
              },
              { id: "b", title: "Advocate", period: "2009", sourceIds: ["parliament-profile"] },
              {
                id: "c",
                title: "Senator for Bomet",
                period: "2022",
                sourceIds: ["star-swearing-in-2022"],
              },
              { id: "d", title: "A second term?", period: "10.08.2027", future: true },
            ]}
          />
        </div>
      </section>

      <CountdownBand />

      <CTABand
        title={["This campaign", "belongs to Bomet."]}
        cta="Pledge your support"
        href="/get-involved"
        ways={[
          {
            title: "Volunteer in your constituency",
            body: "Canvass, register voters.",
            href: "/get-involved#volunteer",
          },
          {
            title: "Host a ward conversation",
            body: "The campaign comes to listen.",
            href: "/get-involved#host",
          },
          {
            title: "Tell us what Term 2 must deliver",
            body: "Your priority, in your words.",
            href: "/get-involved",
          },
        ]}
      />
    </div>
  );
}
