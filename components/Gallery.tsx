import { photos } from "@/data/community";
import { Placeholder, Section } from "./ui";

export function Gallery() {
  return (
    <Section title="Moments from our meetups">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {photos.length
          ? photos.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            ))
          : [1, 2, 3].map((n) => <Placeholder key={n} className="aspect-[4/3]">Event photo coming soon</Placeholder>)}
      </div>
    </Section>
  );
}
