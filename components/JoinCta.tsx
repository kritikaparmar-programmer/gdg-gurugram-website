import { site } from "@/data/site";
import { Container, primaryButton } from "./ui";

export function JoinCta() {
  return (
    <section className="py-12">
      <Container>
        <div className="rounded-3xl bg-surface p-8 sm:p-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Come build with us</h2>
          <p className="mt-3 max-w-xl text-lg text-muted">Joining is free. You will hear about workshops, talks and meetups as they are announced.</p>
          <a className={`${primaryButton} mt-6`} href={site.joinUrl} target="_blank" rel="noopener noreferrer">Join the community</a>
        </div>
      </Container>
    </section>
  );
}
