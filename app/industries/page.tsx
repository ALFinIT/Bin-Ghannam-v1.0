import { ArrowRight } from "iconoir-react";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const industries = [
  "Family offices and holding companies",
  "Real estate developers and brokerages",
  "ADGM, DIFC, DMCC, and free-zone entities",
  "SMEs and owner-led operating companies",
  "International groups with UAE subsidiaries",
  "Sovereign-affiliated and portfolio entities"
];

export default function IndustriesPage() {
  return (
    <main className="site-shell page-industries">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Industries · UAE operating structures</div>
            <h1>Partner-led assurance and advisory for considered UAE businesses.</h1>
            <p>
              We support entities whose governance, regulator expectations, parent-company
              reporting, or investor scrutiny require a higher standard than packaged compliance.
            </p>
            <a className="button" href="/contact">
              Request a confidential consultation <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <Reveal>
            <h2>Where our work is most often engaged</h2>
          </Reveal>
          <div className="service-grid">
            {industries.map((industry, index) => (
              <Reveal className="muted-card" delay={index * 0.03} key={industry}>
                <div className="number">{String(index + 1).padStart(2, "0")}</div>
                <h3>{industry}</h3>
                <p>
                  Engagements are scoped around the entity, regulator, reporting calendar, and
                  board expectation, then delivered with a named partner accountable for the file.
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
