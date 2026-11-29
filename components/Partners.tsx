import { partners, sponsors, type Partner } from "@/data/community";
import { Placeholder, Section } from "./ui";

function Row({ title, list }: { title: string; list: Partner[] }) {
  return (
    <div>
      <h3 className="mb-4 text-xl font-semibold">{title}</h3>
      {list.length ? (
        <ul className="flex flex-wrap gap-4">
          {list.map((p) => (
            <li key={p.name} className="flex min-h-20 items-center gap-3 rounded-2xl bg-surface px-6 py-4 font-semibold">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.logo && <img src={p.logo} alt="" className="h-10 w-auto" />}
              {p.name}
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
