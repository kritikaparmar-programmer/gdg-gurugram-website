import { photos } from "@/data/community";
import { Placeholder, Section } from "./ui";

export function Gallery() {
  return (
    <Section title="Moments from our meetups">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {photos.length
          ? photos.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            ))
          : [1, 2, 3, 4].map((n) => <Placeholder key={n} className="aspect-[4/3]">Event photo coming soon</Placeholder>)}
      </div>
    </Section>
  );
}
