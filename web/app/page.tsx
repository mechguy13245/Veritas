import { ContactForm } from "@/components/contact-form";
import { ReportCard } from "@/components/report-card";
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

function Seal({ className = "seal" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 2" />
      <path d="M10.5 16.5l3.6 3.6 7.4-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function Home() {
  return (
    <TopicProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top" aria-label={`${BRAND} home`}>
            <Seal />
            <span>{BRAND}</span>
          </a>
          <nav aria-label="Main">
            <ul className="nav-links">
              <li><a href="#services">Services</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </nav>
          <TopicLink topic="Free 48-hour AI scan" className="btn btn-sm">
            Free AI scan
          </TopicLink>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="dot" />
                Smart contracts · Security · AI systems · Compliance
              </p>
              <h1>
                Audits at AI speed.
                <br />
                <em>Signed by people.</em>
              </h1>
              <p className="lede">
                Our engine does the scanning, fuzzing and first-draft findings. Senior auditors confirm every issue,
                write the exploit proofs and sign the report. You get a deeper audit in days, not weeks.
              </p>
              <div className="cta-row">
                <TopicLink topic="Smart contract audit" className="btn">
                  Get a fixed quote in 24h
                </TopicLink>
                <TopicLink topic="Free 48-hour AI scan" className="btn btn-ghost">
                  Free 48-hour AI scan →
                </TopicLink>
              </div>
              <ul className="hero-facts">
                {HERO_FACTS.map((f) => (
                  <li key={f.big}>
                    <strong>{f.big}</strong>
                    <span>{f.small}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ReportCard />
          </div>
        </section>

        {/* Scope strip */}
        <section className="strip" aria-label="What we audit">
          <div className="wrap strip-inner mono">
            {SCOPE.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </section>

        {/* The rule */}
        <section className="sec">
          <div className="wrap two-col">
            <div>
              <p className="kicker">The rule</p>
              <h2 className="display">
                No AI-only finding
                <br />
                reaches your report.
              </h2>
            </div>
            <div className="rule-body">
              <p>
                AI is good at the repeatable 70% of an audit: reading every line, running fuzzers and invariant tests,
                matching known exploit patterns. It is not good at judging what matters for <em>your</em> protocol.
              </p>
              <p>
                So every finding carries the name of the senior auditor who confirmed it, and a second auditor reviews
                the report before a partner signs. False positives are thrown out before you see them.
              </p>
              <div className="split">
                <div className="split-col">
                  <h3 className="mono">The engine</h3>
                  <ul>{ENGINE_DOES.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div className="split-col split-human">
                  <h3 className="mono">Senior auditors</h3>
                  <ul>{HUMANS_DO.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="sec sec-alt">
          <div className="wrap">
            <p className="kicker">Process</p>
            <h2 className="display">Five steps. One fixed fee.</h2>
            <ol className="steps">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="step-n mono">{pad(i)}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="step-t mono">{s.time}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="sec">
          <div className="wrap">
            <p className="kicker">Services</p>
            <h2 className="display">
              Start with your contracts.
              <br />
              Stay for everything around them.
            </h2>
            <div className="services">
              {SERVICES.map((s, i) => (
                <article key={s.title} className={`svc${i === 0 ? " svc-lead" : ""}`}>
                  <span className="svc-n mono">{pad(i)}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  {s.topic && (
                    <TopicLink topic={s.topic} className="svc-link">
                      Quote an audit →
                    </TopicLink>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="sec sec-alt">
          <div className="wrap">
            <p className="kicker">Pricing</p>
            <h2 className="display">Fixed fees. Quoted in dollars.</h2>
            <p className="sec-lede">Packages bundle what launches and licence applications actually ask for.</p>
            <div className="packages">
              {PACKAGES.map((p) => (
                <article key={p.name} className={`pkg${p.featured ? " pkg-feature" : ""}`}>
                  <h3>{p.name}</h3>
                  <p className="pkg-for">{p.for}</p>
                  <p className="price">
                    <span className="mono">from</span> {p.from}
                  </p>
                  <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <TopicLink topic={p.topic} className={`btn btn-block${p.featured ? " btn-light" : ""}`}>
                    {p.cta}
                  </TopicLink>
                </article>
              ))}
            </div>

            <div className="table-wrap">
              <table className="prices">
                <caption className="mono">Single engagements</caption>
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
            </div>
          </div>
        </section>

        {/* Payment + badge */}
        <section className="sec sec-ink">
          <div className="wrap two-col">
            <div>
              <p className="kicker">Payment</p>
              <h2 className="display">Paid the way your treasury already works.</h2>
              <p className="sec-lede">
                Invoices are in US dollars, so the price never moves. You pay in USDC or USDT, or BTC and ETH at a
                locked rate. Half on signing, half when the draft report lands.
              </p>
              <ul className="coins mono">{COINS.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
            <div className="badge-card">
              <p className="kicker">Verifiable badge</p>
              <div className="badge" aria-hidden="true">
                <Seal className="badge-seal" />
                <div>
                  <strong>Audited by {BRAND}</strong>
                  <span className="mono">0x9f2c…e71b · verify ↗</span>
                </div>
              </div>
              <p>
                Every final report is hashed on-chain. Your badge links to that hash, so users and exchanges can check
                the report is real and unchanged.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="sec">
          <div className="wrap two-col">
            <div>
              <p className="kicker">FAQ</p>
              <h2 className="display">Straight answers.</h2>
            </div>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="sec sec-alt">
          <div className="wrap two-col">
            <div>
              <p className="kicker">Get started</p>
              <h2 className="display">
                Send us your scope.
                <br />
                <em>Quote in 24 hours.</em>
              </h2>
              <p className="sec-lede">Or start with the free 48-hour AI scan. A repo link is enough.</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-inner">
          <span className="brand brand-sm">
            <Seal />
            {BRAND}
          </span>
          <p className="fine">
            Security audits, penetration tests and readiness reviews are professional services, not statutory audits.
            An audit is not a guarantee of security. © 2026 {BRAND}.
          </p>
        </div>
      </footer>
    </TopicProvider>
  );
}
