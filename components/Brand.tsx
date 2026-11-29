import { site } from "@/data/site";
import { accents } from "./ui";

/** Shows the logo from data/site.ts, or four dots and the name until one is added. */
export function Brand() {
  return (
    <span className="flex items-center gap-2 text-base font-bold whitespace-nowrap sm:gap-2.5 sm:text-lg">
      {site.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.logo} alt="" className="h-8 w-auto" />
      ) : (
        <span aria-hidden className="grid grid-cols-2 gap-0.5">
          {accents.map((c) => <span key={c} className={`size-2.5 rounded-full ${c}`} />)}
        </span>
      )}
      {site.name}
    </span>
  );
}
