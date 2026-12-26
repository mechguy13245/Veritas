import Link from "next/link";
import type { Metadata } from "next";
import { APP_FEATURES, APP_PLANS, APP_URL } from "@/lib/app-plans";
import { PricingCard } from "@/components/ui/pricing-card";
import { PricingSection } from "@/components/ui/pricing-section";
import { AuditCard } from "@/components/audit-card";
import { Mark, Wordmark } from "@/components/brand";
import { SiteFooter } from "@/components/site-footer";
import { ContactForm } from "@/components/contact-form";
import { HeroScan } from "@/components/hero-scan";
import { ReportCard } from "@/components/report-card";
import { Reveal } from "@/components/reveal";
import { Shoreline } from "@/components/shoreline";
import { TopicLink, TopicProvider } from "@/components/topic";
import {
  BRAND,
  COINS,
  ENGINE_DOES,
  FAQ,
  HERO_FACTS,
  HUMANS_DO,
  PACKAGES,
  PRICES,
  SCOPE,
  SERVICES,
  STEPS,
} from "@/lib/content";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <TopicProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="nav">
        <a className="brand" href="#top" aria-label={`${BRAND} home`}>
          <Mark />
          <Wordmark />
        </a>
        <nav aria-label="Main">
          <ul className="nav-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </nav>
        <a href={`${APP_URL}/#history`} className="btn btn-nav">
          Open workspace
        </a>
      </header>

      <main id="main">
        {/* Hero fold */}
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <div aria-hidden="true" className="atmosphere" />
          <Shoreline />
          <div className="hero-inner">
            <p className="eyebrow">Smart contracts · Security · AI systems · Compliance</p>
            <h1 id="hero-heading">
              Audits at <span className="muted">AI speed</span>,
              <br />
              signed by people
            </h1>
            <HeroScan />
            <ul className="facts" aria-label="Key facts">
              {HERO_FACTS.map((f) => (
                <li key={f.big}>
                  <strong>{f.big}</strong> <span>{f.small}</span>
                </li>
              ))}
            </ul>
            <AuditCard />
          </div>
        </section>

        {/* Scope strip */}
        <section className="strip" aria-label="What we audit">
          <div className="wrap strip-inner">
            {SCOPE.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </section>

        {/* The rule */}
        <section className="sec">
          <div className="wrap">
            <Reveal className="sec-head">
              <p className="kicker">The rule</p>
              <h2>
                No <span className="muted">AI-only</span> finding
                <br />
                reaches your report
              </h2>
            </Reveal>
            <div className="rule">
              <Reveal className="rule-body">
                <p>
                  AI is good at the repeatable 70% of an audit: reading every line, running fuzzers and invariant
                  tests, matching known exploit patterns. It is not good at judging what matters for{" "}
                  <em>your</em> protocol.
                </p>
                <p>
                  So every finding carries the name of the senior auditor who confirmed it, and a second auditor
                  reviews the report before a partner signs. False positives are thrown out before you see them.
                </p>
                <div className="split">
                  <div>
                    <h3>The engine</h3>
                    <ul>{ENGINE_DOES.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                  <div className="split-human">
                    <h3>Senior auditors</h3>
                    <ul>{HUMANS_DO.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <ReportCard />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="sec">
          <div className="wrap">
            <Reveal className="sec-head">
              <p className="kicker">Process</p>
              <h2>
                Five steps. <span className="muted">One</span> fixed fee
              </h2>
            </Reveal>
            <p><Link href="/guides/security-audit-scope-checklist">Prepare an audit scope brief</Link></p>
            <ol className="grid grid-5">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 70} className="cell">
                    <span className="idx">{pad(i)}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.body}</p>
                      <span className="time">{s.time}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="sec">
          <div className="wrap">
            <Reveal className="sec-head">
              <p className="kicker">Services</p>
              <h2>
                Start with your <span className="muted">contracts</span>.
                <br />
                Stay for everything around them
              </h2>
            </Reveal>
            <div className="grid grid-3">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 70} className="cell">
                  <span className="idx">{pad(i)}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    {s.topic && (
                      <TopicLink topic={s.topic} className="text-link">
                        Quote an audit →
                      </TopicLink>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* App subscriptions */}
        <section id="pricing" className="sec app-pricing" aria-labelledby="app-pricing-heading">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker">SealByte app · Pricing</p>
              <h2 id="app-pricing-heading">
                A workspace for <span className="muted">release reviews</span>
              </h2>
              <p className="lede">Planned monthly subscriptions for reviewing evidence with your team.</p>
            </div>
            <div className="app-plan-notice">
              <h3>Checkout is not available yet</h3>
              <p>
                Prices are in US dollars per month. Subscriptions are planned; the current workspace remains
                available without a paid plan. Plan allowances will be published before checkout opens.
              </p>
            </div>
            <div className="app-plan-offers">
              <PricingSection>
                {APP_PLANS.map((plan) => (
                  <PricingCard
                    key={plan.name}
                    name={plan.name}
                    price={`$${plan.price}`}
                    period="USD / month"
                    description={plan.audience}
                    badge={plan.name === "Business" ? "Recommended" : undefined}
                    action={
                      <a className={plan.name === "Business" ? "btn" : "btn btn-outline"} href={`${APP_URL}/#new`}>
                        Open review workspace <span aria-hidden="true">→</span>
                      </a>
                    }
                  />
                ))}
              </PricingSection>
            </div>
            <div className="app-plan-workspace">
              <h3>Explore the current workspace</h3>
              <p>These review tools are available now, before subscriptions launch.</p>
              <ul>{APP_FEATURES.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <div className="app-plan-links">
                <a className="btn" href={`${APP_URL}/#plans`}>View plans in the app →</a>
                <a className="text-link" href="#service-pricing">Professional audit pricing →</a>
              </div>
            </div>
          </div>
        </section>

        {/* Professional service pricing */}
        <section id="service-pricing" className="sec">
          <div className="wrap">
            <Reveal className="sec-head">
              <p className="kicker">Professional services · Pricing</p>
              <h2>
                Fixed fees. Quoted in <span className="muted">dollars</span>
              </h2>
              <p className="lede">
                Professional engagements are quoted separately from app subscriptions. Packages bundle what
                launches and licence applications actually ask for.
              </p>
            </Reveal>
            <div className="packages">
              {PACKAGES.map((p, i) => (
                <Reveal key={p.name} delay={i * 70} className={`pkg${p.featured ? " pkg-dark" : ""}`}>
                  <h3>{p.name}</h3>
                  <p className="pkg-for">{p.for}</p>
                  <p className="price">
                    <span>from</span> {p.from}
                  </p>
                  <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <TopicLink topic={p.topic} className={`btn btn-block${p.featured ? " btn-light" : ""}`}>
                    {p.cta}
                  </TopicLink>
                </Reveal>
              ))}
            </div>

            <Reveal className="table-wrap">
              <table className="prices">
                <caption>Single engagements</caption>
                <thead>
                  <tr>
                    <th scope="col">Engagement</th>
                    <th scope="col">From</th>
                    <th scope="col">Turnaround</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICES.map((p) => (
                    <tr key={p.name}>
                      <th scope="row">{p.name}</th>
                      <td>{p.from}</td>
                      <td>{p.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="fine">
                Fix reviews are 15–25% of the audit fee. Solana, Move and Rust carry a 20–30% premium. Reports needed
                in under 7 days carry a 25–50% rush fee.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Payment + badge */}
        <section className="sec">
          <div className="wrap">
            <Reveal className="access">
              <div className="access-card">
                <AuditCard compact />
                <p className="caption">
                  Every final report is hashed on-chain. Your badge links to that hash, so users and exchanges can
                  check the report is real and unchanged.
                </p>
              </div>
              <div className="access-copy">
                <p className="kicker">Professional services · Payment</p>
                <h2>
                  Paid the way your <span className="muted">treasury</span> already works
                </h2>
                <p className="lede">
                  Invoices are in US dollars, so the price never moves. You pay in USDC or USDT, or BTC and ETH at a
                  locked rate through BitPay. Half on signing, half when the draft report lands.
                </p>
                <ul className="coins">{COINS.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="sec">
          <div className="wrap two-col">
            <Reveal>
              <p className="kicker">FAQ</p>
              <h2>
                Straight <span className="muted">answers</span>
              </h2>
            </Reveal>
            <Reveal className="faq" delay={60}>
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="sec">
          <div className="wrap two-col">
            <Reveal>
              <p className="kicker">Get started</p>
              <h2>
                Send us your scope.
                <br />
                <span className="muted">Quote in 24 hours</span>
              </h2>
              <p className="lede">Or start with the free 48-hour AI scan. A repo link is enough.</p>
            </Reveal>
            <Reveal delay={60}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </TopicProvider>
  );
}
