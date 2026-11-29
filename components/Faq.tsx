import type { Faq as Item } from "@/data/community";

export function Faq({ items }: { items: Item[] }) {
  return (
    <div className="max-w-3xl divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden className="text-2xl text-blue transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="pb-5 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
