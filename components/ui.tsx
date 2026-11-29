import type { ReactNode } from "react";

export const accents = ["bg-blue", "bg-red", "bg-yellow", "bg-green"] as const;
export const accentBorders = ["border-blue", "border-red", "border-yellow", "border-green"] as const;

const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 text-base font-semibold transition-colors";
export const primaryButton = `${buttonBase} bg-blue text-bg hover:bg-ink`;
export const secondaryButton = `${buttonBase} border border-line text-ink hover:border-ink`;

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Section({ title, intro, id, children }: { title: string; intro?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="py-12 sm:py-16">
      <Container>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-lg text-muted">{intro}</p>}
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <Container className="pt-14 pb-4 sm:pt-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>
    </Container>
  );
}

export function Placeholder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-2xl border border-dashed border-line p-6 text-center text-muted ${className}`}>
      {children}
    </div>
  );
}
