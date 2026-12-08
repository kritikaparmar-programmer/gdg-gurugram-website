import { partners, sponsors, type Partner } from "@/data/community";
import { Placeholder, Section } from "./ui";

function Row({ title, list }: { title: string; list: Partner[] }) {
  return (
    <div>
      <h3 className="mb-4 text-xl font-semibold">{title}</h3>
      {list.length ? (
        <ul className="flex flex-wrap gap-3">
          {list.map((p) => (
            <li key={p.name}>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-3 rounded-2xl bg-surface px-5 py-3 font-semibold hover:bg-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.logo && <img src={p.logo} alt="" className="h-8 w-auto" />}
                  {p.name}
                </a>
              ) : (
                <span className="flex min-h-14 items-center gap-3 rounded-2xl bg-surface px-5 py-3 font-semibold">{p.name}</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <Placeholder className="min-h-28">{title} will be listed here.</Placeholder>
      )}
    </div>
  );
}

export function Partners() {
  return (
    <Section title="Sponsors and partners">
      <div className="grid gap-8 md:grid-cols-2">
        <Row title="Sponsors" list={sponsors} />
        <Row title="Community partners" list={partners} />
      </div>
    </Section>
  );
}
