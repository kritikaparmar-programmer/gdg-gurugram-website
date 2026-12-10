import Link from "next/link";
import { photos } from "@/data/community";
import { Placeholder, Section, secondaryButton } from "./ui";

/** Pass `limit` for a short version with a link to the full set. */
export function Gallery({ limit }: { limit?: number }) {
  const shown = limit ? photos.slice(0, limit) : photos;

  return (
    <Section title="Moments from our meetups" id="photos">
      {photos.length ? (
        <>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {shown.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" className="mb-4 h-auto w-full break-inside-avoid rounded-2xl" />
            ))}
          </div>
          {limit && photos.length > limit && (
            <div className="mt-4"><Link href="/about/#photos" className={secondaryButton}>See all photos</Link></div>
          )}
        </>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[1, 2, 3].map((n) => <Placeholder key={n} className="aspect-[4/3]">Event photo coming soon</Placeholder>)}
        </div>
      )}
    </Section>
  );
}
