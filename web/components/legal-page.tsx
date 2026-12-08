import Link from "next/link";
import type { ReactNode } from "react";
import { Mark, Wordmark } from "@/components/brand";
import { SiteFooter } from "@/components/site-footer";
import { BRAND } from "@/lib/content";
import { LEGAL_LINKS, LEGAL_UPDATED } from "@/lib/legal";

export function LegalPage({
  title,
  intro,
  path,
  children,
}: {
  title: string;
  intro: ReactNode;
  path: (typeof LEGAL_LINKS)[number]["href"];
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <Link className="brand" href="/" aria-label={`${BRAND} home`}>
          <Mark />
          <Wordmark />
        </Link>
        <nav aria-label="Main">
          <ul className="nav-links">
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#pricing">Pricing</Link></li>
            <li><Link href="/#faq">FAQ</Link></li>
          </ul>
        </nav>
        <Link href="/#contact" className="btn btn-nav">
          Get a quote
        </Link>
      </header>

      <main id="main" className="legal">
        <div className="wrap legal-grid">
          <aside className="legal-side">
            <nav aria-label="Legal documents">
              <ul>
                {LEGAL_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} aria-current={l.href === path ? "page" : undefined}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <article className="legal-doc">
            <p className="kicker">Legal · Last updated {LEGAL_UPDATED}</p>
            <h1>{title}</h1>
            <div className="legal-intro">{intro}</div>
            {children}
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
