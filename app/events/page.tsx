import type { Metadata } from "next";
import { EventLists } from "@/components/EventLists";
import { JoinCta } from "@/components/JoinCta";
import { TodayBanner } from "@/components/TodayBanner";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past workshops, talks, hackathons and conferences from GDG Gurugram.",
};

export default function EventsPage() {
  return (
    <>
      <TodayBanner />
      <PageHeader title="Events" intro="Workshops, talks, build sprints and conferences across Gurugram and NCR." />
      <EventLists />
      <JoinCta />
    </>
  );
}
