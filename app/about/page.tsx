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
<<<<<<< HEAD
            <div className="eyebrow">Chartered accountants & auditors · DIFC/FSRA and Dubai Malls approved auditor</div>
            <h1>A chartered audit, tax and accountancy practice — built deliberately for the UAE's most considered businesses.</h1>
            <p>
              Bin Ghannam Accountancy, Tax and Audit was founded in Dubai in 2015 by Abdullah Bin
              Ghannam. The practice has grown to four offices, two UAE offices — one inside the Abu
              Dhabi Global Market, one on Sheikh Zayed Road — and supporting offices in the United
              Kingdom and Malaysia.
=======
            <div className="eyebrow">
              Chartered Accountants & Auditors · Offices in Abu Dhabi Global Market and Dubai
            </div>
            <h1>
              A chartered audit, tax and accountancy practice — built deliberately for the UAE&apos;s
              most considered businesses.
            </h1>
            <p>
              Bin Ghannam Accountancy, Tax and Audit was founded in Dubai in 2015 by Abdulla Bin
              Ghannam. The practice has grown to four offices — two in the UAE, one inside the Abu
              Dhabi Global Market and one on Sheikh Zayed Road — with supporting offices in the United
              Kingdom and Malaysia. More than 1,000 UAE entities have engaged the firm since founding.
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
            </p>
            <a className="button" href="#consultation">
              Request a confidential consultation <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <div className="jurisdiction-strip">
        <div><strong>ADGM</strong>Approved Service Provider</div>
        <div><strong>ADGM</strong>Approved Auditor & Liquidator</div>
        <div><strong>DIFC</strong>Approved Auditor & Liquidator</div>
        <div><strong>UAE</strong>Ministry of Economy Authorised</div>
        <div><strong>EMAAR</strong>Malls Appointed Auditor</div>
      </div>

      <section className="section">
<<<<<<< HEAD
        <div className="narrow story-grid">
          <Reveal className="section-copy">
            <h2>The story</h2>
            <p>
              In 2015, Abdullah Bin Ghannam left more than a decade of senior financial leadership
              inside large-scale UAE government and semi-government organisations to found the
              practice. The intention was simple and specific: to build a chartered audit and
              advisory firm that would serve UAE family offices, sovereign-affiliated entities,
              holding companies, and ambitious owner-led businesses with the technical rigour of
              a major firm and the calibrated, partner-led service model of a private practice.
            </p>
            <p>
              What has not changed is eleven years into the model. Every engagement is
              partner-led. Every scope is fixed in writing before work begins. Every audit file is
              partner-reviewed and senior-signed.
            </p>
          </Reveal>
          <Reveal className="image-placeholder about-image" delay={0.08}>
            Dubai
=======
        <div className="narrow">
          <Reveal>
            <h2>The story</h2>
          </Reveal>
          <Reveal className="section-copy" delay={0.08}>
            <p>
              In 2015, Abdulla Bin Ghannam left more than a decade of senior financial leadership
              inside large-scale UAE government and semi-government organisations to found the
              practice. The intention was simple and specific: to build a chartered audit and advisory
              firm that would serve UAE family offices, sovereign-affiliated entities, holding
              companies, and ambitious owner-led businesses with the technical rigour of a Big-Four
              file and the calibrated, partner-led service of a private practice.
            </p>
            <p>
              Over the following years the firm grew to four partners, more than 1,000 cumulative UAE
              engagements, and a dual-office UAE structure — anchored by the dedicated office inside
              the Abu Dhabi Global Market and the Dubai headquarters on Sheikh Zayed Road. The firm
              earned approved-auditor and approved-service-provider standing with the UAE
              jurisdictions that matter: ADGM, DIFC, the UAE Ministry of Economy, and EMAAR Malls.
            </p>
            <p>
              Approved Liquidator status was added under both the ADGM and DIFC insolvency frameworks,
              alongside ACCA Approved Employer (Trainee Development, Gold) recognition and ICAEW
              signatory status. Professional-indemnity coverage of AED 1.5 million in Dubai and AED 3
              million in ADGM reflects the calibre of engagement the firm now serves.
            </p>
            <p>
              What has not changed is the model. Every engagement is partner-led. Every scope is fixed
              in writing before work begins. Every audit file is partner-reviewed and senior-signed.
              The firm has chosen, deliberately, not to scale into a volume practice — and has been
              rewarded by the kind of clients for whom that calibration matters.
            </p>
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
          </Reveal>
        </div>
      </section>

      <section className="section soft">
        <div className="narrow">
          <Reveal>
            <h2>The partner team</h2>
            <p className="section-subtitle">
              Every engagement is led by one of the four partners below. The senior who attends your
              first conversation is the senior accountable for delivery.
            </p>
          </Reveal>
          {partners.map((partner, index) => (
            <Reveal className="partner-row" delay={index * 0.04} key={partner.name}>
              <div className="image-placeholder partner-avatar" aria-hidden="true">
                <span>
                  {partner.name
                    .split(" ")
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")}
                </span>
              </div>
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
