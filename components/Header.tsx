"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/data/site";
import { Brand } from "./Brand";
import { Container, primaryButton } from "./ui";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, ""));

  const links = nav.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      onClick={() => setOpen(false)}
      aria-current={isActive(item.href) ? "page" : undefined}
      className={`rounded-full px-4 py-2 font-medium ${isActive(item.href) ? "bg-surface text-ink" : "text-muted hover:text-ink"}`}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link href="/" onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">{links}</nav>
        <div className="flex items-center gap-2">
          <a className={`${primaryButton} max-sm:px-4`} href={site.joinUrl} target="_blank" rel="noopener noreferrer">Join</a>
          <button
            type="button"
            className="min-h-11 rounded-full border border-line px-4 font-medium md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </Container>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line md:hidden">
          <Container className="flex flex-col gap-1 py-3">{links}</Container>
        </nav>
      )}
    </header>
  );
}
