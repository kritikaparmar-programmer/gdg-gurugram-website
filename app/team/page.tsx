import type { Metadata } from "next";
import { JoinCta } from "@/components/JoinCta";
import { People } from "@/components/People";
import { PageHeader, Placeholder, Section } from "@/components/ui";
import { organizers, volunteers } from "@/data/team";

export const metadata: Metadata = {
  title: "Team",
  description: "The organizers and volunteers who run GDG Gurugram.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader title="Team" intro="The people who plan our events and look after the community." />
      <Section title="Organizers"><People people={organizers} /></Section>
      <Section title="Volunteers">
        {volunteers.length ? <People people={volunteers} /> : <Placeholder className="min-h-40">Volunteer profiles are coming soon.</Placeholder>}
      </Section>
      <JoinCta />
    </>
  );
}
