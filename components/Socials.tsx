import { site } from "@/data/site";

export function Socials() {
  return (
    <ul className="space-y-2">
      {site.socials.map((s) => (
        <li key={s.label}>
          <span className="text-muted">{s.label}: </span>
          {site.showSocialLinks ? (
            <a className="underline underline-offset-4" href={s.url} target="_blank" rel="noopener noreferrer">{s.handle}</a>
          ) : (
            <span>{s.handle}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ContactEmail() {
  return site.contactEmail ? (
    <a className="underline underline-offset-4" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
  ) : (
    <span className="text-muted">Contact email coming soon</span>
  );
}
