import Link from "next/link";
import { EventLists } from "@/components/EventLists";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { JoinCta } from "@/components/JoinCta";
import { Partners } from "@/components/Partners";
import { People } from "@/components/People";
import { TodayBanner } from "@/components/TodayBanner";
import { accentBorders, Container, primaryButton, Section, secondaryButton } from "@/components/ui";
import { YearLine } from "@/components/YearLine";
import { activities, faqs } from "@/data/community";
import { site } from "@/data/site";
import { organizers } from "@/data/team";

export default function HomePage() {
  return (
    <>
      <TodayBanner />
      <Container className="pt-14 pb-10 sm:pt-24">
        <h1 className="max-w-4xl text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl">
          Gurugram&apos;s developers, building together
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          {site.name} is a community of {site.members} members in NCR&apos;s tech corridor. We learn through workshops, talks, hackathons and our annual DevFest.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className={primaryButton} href={site.joinUrl} target="_blank" rel="noopener noreferrer">Join the community</a>
          <Link className={secondaryButton} href="/events/">See events</Link>
        </div>
        <div className="mt-16">
          <YearLine />
        </div>
      </Container>

      <Section title="What we do" intro="Whether you are designing large systems, putting AI workflows into production or building your first web app, there is a place for you.">
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {activities.map((a, i) => (
            <li key={a.title} className={`border-l-4 pl-5 ${accentBorders[i % accentBorders.length]}`}>
              <h3 className="text-xl font-bold">{a.title}</h3>
              <p className="mt-2 max-w-md text-muted">{a.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <EventLists pastLimit={3} />
      <Gallery />

      <Section title="Meet the organizers">
        <People people={organizers} />
        <div className="mt-8"><Link className={secondaryButton} href="/team/">Meet the team</Link></div>
      </Section>

      <Partners />
      <Section title="New here?"><Faq items={faqs} /></Section>
      <JoinCta />
    </>
  );
}
