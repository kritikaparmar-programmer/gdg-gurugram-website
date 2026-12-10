import type { Metadata } from "next";
import { Agenda } from "@/components/Agenda";
import { Faq } from "@/components/Faq";
import { FeedbackCta } from "@/components/FeedbackCta";
import { TicketPanel } from "@/components/TicketPanel";
import { accentBorders, Container, Section } from "@/components/ui";
import { devfest, devfestFaqs, speakers } from "@/data/devfest";

export const metadata: Metadata = {
  title: "DevFest Gurugram 2026",
  description: "DevFest Gurugram 2026, 12 December at the Google Office: agenda, speakers, venue and tickets.",
};

const highlights = [
  { title: "2026 tech wrapped", text: "The year's biggest changes across Gemini, Google AI Studio, Vertex AI, Google Cloud, Android and the web, with live demos." },
  { title: "Creator track", text: "A first for our DevFest: a track on tech storytelling, building an audience and using AI in your creative work." },
  { title: "Holiday festivities", text: "Community booths, networking zones, giveaways and a countdown to 2027." },
];

export default function DevFestPage() {
  return (
    <>
      <Container className="grid gap-8 pt-14 sm:pt-20 lg:grid-cols-[1.6fr_1fr] lg:items-end">
        <div>
          <h1 className="text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl">DevFest Gurugram 2026</h1>
          <p className="mt-5 text-xl">Saturday, 12 December 2026, 9:30 AM to 4:00 PM IST</p>
          <p className="mt-1 text-xl text-muted">{devfest.venueName}</p>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            The year-end wrap and creator edition: a day of code, community and holiday cheer, with one track for technology and one for creators.
          </p>
        </div>
        <TicketPanel />
      </Container>

      <Section title="What is in this edition">
        <ul className="grid gap-5 md:grid-cols-3">
          {highlights.map((h, i) => (
            <li key={h.title} className={`rounded-2xl border-t-4 bg-surface p-6 ${accentBorders[i]}`}>
              <h3 className="text-xl font-bold">{h.title}</h3>
              <p className="mt-2 text-muted">{h.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Agenda" id="agenda"><Agenda /></Section>

      <Section title="Speakers">
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {speakers.map((s, i) => (
            <li key={s.name} className={`border-l-4 pl-4 ${accentBorders[i % accentBorders.length]}`}>
              <p className="text-lg font-bold">{s.name}</p>
              <p className="text-muted">{s.part}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">Creator panelists and speaker photos are coming soon.</p>
      </Section>

      <Section title="Getting there" id="venue" intro={devfest.address}>
        <iframe
          title={`Map showing ${devfest.venueName}`}
          src={devfest.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full rounded-2xl border border-line bg-surface"
        />
      </Section>

      <Section title="Good to know"><Faq items={devfestFaqs} /></Section>
      <FeedbackCta />
    </>
  );
}
