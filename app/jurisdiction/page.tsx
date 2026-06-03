import { ArrowRight } from "iconoir-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function JurisdictionPage() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">ADGM Approved Service Provider - DIFC - UAE Mainland</div>
            <h1>ADGM Approved Service Provider. Trusted across the UAE.</h1>
            <p>
              Bin Ghannam Accountancy, Tax and Audit is an ADGM and DIFC approved practice with
              UAE mainland and free-zone coverage.
            </p>
            <a className="button" href="#consultation">
              Speak with a partner <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <div className="jurisdiction-strip">
        <div><strong>ADGM</strong>Approved Service Provider</div>
        <div><strong>ADGM</strong>Approved Auditor & Liquidator</div>
        <div><strong>DIFC</strong>Approved Auditor & Liquidator</div>
        <div><strong>UAE</strong>Ministry of Economy Authorised</div>
        <div><strong>EMAAR</strong>Approved Service Provider</div>
      </div>

      <section className="section">
        <div className="narrow">
          <Reveal>
            <h2>A senior partner in the room. Wherever the room is.</h2>
          </Reveal>
          <div className="section-copy">
            {["Desire", "Obstacle", "Solution", "Engagement"].map((title) => (
              <Reveal key={title}>
                <div className="eyebrow">{title}</div>
                <p>
                  Imagine running a UAE entity where the regulatory calendar is settled, the audit
                  file is partner-reviewed, and the tax position is reconciled before the deadline
                  appears on your inbox.
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="narrow">
          <Reveal>
            <h2>Where we are approved.</h2>
          </Reveal>
          <div className="proof-grid">
            {["Regulators & Authorities", "Free Zones", "Banks, Bodies & Memberships"].map((title) => (
              <Reveal className="muted-card" key={title}>
                <h3>{title}</h3>
                <p>
                  ADGM, DIFC, DMCC, DAFZA, UAE Ministry of Economy, selected banks, and major
                  free-zone authorities.
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="consultation">
        <div className="container">
          <Reveal className="cta-panel">
            <h2>A confidential conversation, not a sales call.</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
