import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { JoinCta } from "@/components/JoinCta";
import { ContactEmail, Socials } from "@/components/Socials";
import { accentBorders, PageHeader, Section } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

const values = [
  { title: "Open to all", text: "Everyone who wants to discuss and learn about software development is welcome, whatever their experience." },
  { title: "Learn by building", text: "Practical workshops and build sprints come first, so you leave with something you made." },
  { title: "Share what you know", text: "Members learn from each other through talks, mentoring and real project stories." },
  { title: "Diversity and inclusion", text: "We work to create an environment that supports people from different backgrounds." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About" intro={site.description} />
      <Section title="Who we are">
        <div className="max-w-3xl space-y-4 text-lg">
          <p>We are software developers, UX and UI designers, product designers, cloud professionals and people interested in Google and open-source technologies.</p>
          <p>Our activities range from hands-on codelabs, tech talks and hackathons to study jams, I/O Extended events and our annual DevFest.</p>
          <p>Whether you are designing large systems, putting AI workflows into production or building your first web app, GDG Gurugram is a place to meet peers, share real-world lessons and shape the local developer community.</p>
        </div>
      </Section>
      <Section title="What we care about">
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {values.map((v, i) => (
            <li key={v.title} className={`border-l-4 pl-5 ${accentBorders[i]}`}>
              <h3 className="text-xl font-bold">{v.title}</h3>
              <p className="mt-2 max-w-md text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Watch">
        <iframe
          title="GDG Gurugram chapter video"
          src={`https://www.youtube-nocookie.com/embed/${site.videoId}`}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full max-w-3xl rounded-2xl border border-line bg-surface"
        />
      </Section>
      <Gallery />
      <Section title="Contact" id="contact" intro="To speak, volunteer, sponsor or partner with us, get in touch.">
        <div className="space-y-4 text-lg"><p><ContactEmail /></p><Socials /></div>
      </Section>
      <JoinCta />
    </>
  );
}
