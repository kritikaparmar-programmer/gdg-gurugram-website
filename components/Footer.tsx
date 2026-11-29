import Link from "next/link";
import { nav, site } from "@/data/site";
import { Brand } from "./Brand";
import { ContactEmail, Socials } from "./Socials";
import { accents, Container } from "./ui";

export function Footer() {
  return (
    <footer className="mt-12">
      <div aria-hidden className="grid h-1.5 grid-cols-4">
        {accents.map((c) => <span key={c} className={c} />)}
      </div>
      <Container className="grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-4 max-w-md text-muted">{site.disclaimer}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-semibold">Pages</h2>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}><Link className="text-muted hover:text-ink" href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="break-words">
          <h2 className="font-semibold">Find us</h2>
          <div className="mt-3 space-y-3">
            <Socials />
            <p><ContactEmail /></p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
