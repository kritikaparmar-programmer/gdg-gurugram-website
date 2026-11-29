import type { Person } from "@/data/team";
import { accents } from "./ui";

export function People({ people }: { people: Person[] }) {
  return (
    <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
      {people.map((p, i) => (
        <li key={p.name} className="rounded-2xl bg-surface p-4">
          {p.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.photo} alt={p.name} className="aspect-square w-full rounded-xl object-cover" />
          ) : (
            <div className={`flex aspect-square w-full flex-col items-center justify-center rounded-xl text-bg ${accents[i % accents.length]}`}>
              <span aria-hidden className="text-4xl font-bold">{p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
              <span className="mt-1 text-sm font-medium">Photo coming soon</span>
            </div>
          )}
          <h3 className="mt-4 text-lg font-bold">
            {p.profile ? <a className="underline underline-offset-4" href={p.profile} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}
          </h3>
          <p>{p.role}</p>
          {p.company && <p className="text-muted">{p.company}</p>}
        </li>
      ))}
    </ul>
  );
}
