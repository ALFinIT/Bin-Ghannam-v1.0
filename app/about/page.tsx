import { ArrowRight } from "iconoir-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const partners = [
  {
    name: "Abdullah Bin Ghannam",
    role: "Founder & Chief Executive",
    body: "Senior financial leadership across large-scale UAE organisations, with oversight of audit, governance, tax, and sovereign functions."
  },
  {
    name: "Sarfraz Khanani, FCA, ACMA",
    role: "Partner, Audit & Assurance",
    body: "Financial reporting, assurance, and audit leadership across UAE, ADGM, DIFC, and international parent reporting."
  },
  {
    name: "Muhammad Zahid Aziz, CPA",
    role: "Partner, Accounting & Taxation",
    body: "Accounting, taxation, and CFO support across real-estate, family-office, and regulated UAE structures."
  },
  {
    name: "Shakeel Ahmad (UK), CPA, FFA",
    role: "Director, UK Operations",
    body: "Financial Officer for businesses across the UK and inbound UAE parent reporting requirements."
  }
];

export default function AboutPage() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Chartered Accountants & Auditors - Dubai - ADGM - DIFC</div>
            <h1>The practice is partner-led by design.</h1>
            <p>
              Every engagement is led by one of four partners below. The senior who attends your
              first conversation is the senior accountable for delivery.
            </p>
            <a className="button" href="#consultation">
              Request a confidential consultation <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section soft">
        <div className="narrow">
          <Reveal>
            <h2>The partner team</h2>
          </Reveal>
          {partners.map((partner, index) => (
            <Reveal className="partner-row" delay={index * 0.04} key={partner.name}>
              <div className="image-placeholder">Partner image</div>
              <div className="section-copy">
                <div className="eyebrow">Finance & accounting professional</div>
                <h2 style={{ textAlign: "left", marginBottom: 12 }}>{partner.name}</h2>
                <p><strong>{partner.role}</strong></p>
                <p>{partner.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="cta-panel">
            <h2>Why we exist?</h2>
            <p>
              To provide the financial clarity and integrity that allows UAE family offices,
              sovereign-affiliated entities, holding companies, and SMEs to build lasting legacies.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <Reveal>
            <h2>Our values</h2>
          </Reveal>
          <Reveal className="values-board">
            <div className="values-head">
              <div className="eyebrow">The founding principles</div>
              <h3>Integrity. Objectivity. Independence.</h3>
            </div>
            <div className="values-row">
              {["Aligned Growth", "Tailored Solutions", "Partner-Led Relationships"].map(
                (value, index) => (
                  <div className="values-cell" key={value}>
                    <div className="number">{String(index + 1).padStart(2, "0")}</div>
                    <h3>{value}</h3>
                    <p>Engagements are scoped around the entity, never packaged into tiers.</p>
                  </div>
                )
              )}
            </div>
            <div className="values-row">
              {["Calibrated Rigour", "Transparency & Integrity", "Commitment to Excellence"].map(
                (value, index) => (
                  <div className="values-cell" key={value}>
                    <div className="number">{String(index + 4).padStart(2, "0")}</div>
                    <h3>{value}</h3>
                    <p>The same technical methodology is applied to every client.</p>
                  </div>
                )
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="consultation">
        <div className="container">
          <Reveal className="cta-panel">
            <h2>Speak to a partner</h2>
            <p>A 45-minute conversation with a partner.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
