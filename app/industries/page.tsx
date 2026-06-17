import { ArrowRight } from "iconoir-react";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

<<<<<<< HEAD
const industries = [
  "Family offices and holding companies",
  "Real estate developers and brokerages",
  "ADGM, DIFC, DMCC, and free-zone entities",
  "SMEs and owner-led operating companies",
  "International groups with UAE subsidiaries",
  "Sovereign-affiliated and portfolio entities"
=======
const sectors = [
  {
    tag: "Real Estate",
    title: "Real Estate & Construction",
    body:
      "RERA-compliant escrow account audits, project cost certification, and developer financial reporting. We understand revenue recognition on long-cycle developments, JV structures, and the documentation the Land Department and lenders expect on the file.",
  },
  {
    tag: "Financial Services",
    title: "Financial Services & Fintech",
    body:
      "Audit and outsourced compliance for FSRA-, DIFC-, and Central Bank-regulated firms. Regulatory return preparation, MLRO and Compliance Officer secondment, and prudential reporting calibrated to the conduct standards each regulator enforces.",
  },
  {
    tag: "Family Offices",
    title: "Family Offices & Holding Companies",
    body:
      "Consolidated audit across multi-entity family wealth structures, ADGM and DIFC SPVs, and holding companies. Discreet, partner-led engagements that reconcile intercompany flows and present a clean group picture for principals and their advisers.",
  },
  {
    tag: "Trading & FMCG",
    title: "Trading, Logistics & FMCG",
    body:
      "Free-zone and Mainland trading entities, distribution groups, and FMCG operators. Inventory valuation, margin analysis, VAT on cross-border supply, and the high-volume transaction testing these businesses require.",
  },
  {
    tag: "Virtual Assets",
    title: "Crypto & Virtual Assets",
    body:
      "Support through VARA and ADGM virtual-asset licensing, proof-of-reserve and proof-of-solvency engagements, and audit of digital-asset holdings. We bridge conventional assurance standards with the controls regulators now expect from VASPs.",
  },
  {
    tag: "Hospitality",
    title: "Hospitality & F&B",
    body:
      "Multi-outlet restaurant groups, hotels, and leisure operators. Service-charge and tronc accounting, point-of-sale reconciliation, VAT on mixed supplies, and the cost controls that protect margin across locations.",
  },
  {
    tag: "Healthcare",
    title: "Healthcare & Professional Services",
    body:
      "Clinics, medical groups, and professional partnerships. Payroll and WPS compliance, partner profit-share accounting, and reporting aligned to DOH and DHA licensing requirements.",
  },
  {
    tag: "Technology",
    title: "Technology & SaaS",
    body:
      "Software, platform, and technology businesses. Subscription and deferred-revenue recognition, R&D cost treatment, share-option accounting, and investor-grade reporting ahead of funding rounds.",
  },
  {
    tag: "Non-Profit",
    title: "Non-Profit, Foundations & Associations",
    body:
      "Foundations, endowments, and member associations. Grant and restricted-fund reporting, governance assurance, and the transparency that donors, trustees, and regulators require.",
  },
];

const obligations = [
  ["Real Estate & Construction", "RERA escrow audit · project cost certification"],
  ["Financial Services & Fintech", "FSRA / Central Bank returns · MLRO function"],
  ["Family Offices & SPVs", "ADGM / DIFC SPV audit · group consolidation"],
  ["Crypto & Virtual Assets", "VARA compliance · proof-of-reserve engagements"],
  ["Trading, Logistics & FMCG", "Free-zone audit · inventory & VAT testing"],
  ["Healthcare & Professional Services", "DOH / DHA alignment · payroll & WPS"],
];

const faqs = [
  {
    q: "Q1. My sector is not listed — can you still help?",
    a: "Almost certainly. The sectors above are where we hold the deepest experience, but our audit, tax, and advisory methodology applies across every regulated and unregulated industry in the UAE. Tell us your sector in a fifteen-minute call and we will confirm the partner who fits.",
  },
  {
    q: "Q2. Why does sector experience matter for an audit?",
    a: "Each sector carries its own revenue-recognition rules, regulator, and common error patterns — escrow in real estate, deferred revenue in SaaS, proof-of-reserve in virtual assets. A partner who already knows where the risk sits delivers a faster, cleaner audit and fewer surprises at filing.",
  },
  {
    q: "Q3. Can you audit a multi-sector group?",
    a: "Yes. Many of our clients are holding structures spanning real estate, trading, and financial services under one parent. We consolidate across the group, reconcile intercompany positions, and issue a single coordinated opinion.",
  },
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
];

export default function IndustriesPage() {
  return (
<<<<<<< HEAD
    <main className="site-shell page-industries">
=======
    <main className="site-shell">
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
<<<<<<< HEAD
            <div className="eyebrow">Industries · UAE operating structures</div>
            <h1>Partner-led assurance and advisory for considered UAE businesses.</h1>
            <p>
              We support entities whose governance, regulator expectations, parent-company
              reporting, or investor scrutiny require a higher standard than packaged compliance.
            </p>
            <a className="button" href="/contact">
              Request a confidential consultation <ArrowRight width={16} height={16} />
=======
            <div className="eyebrow">Industries · Sector specialisation</div>
            <h1>Audit and tax expertise, calibrated to your sector.</h1>
            <p>
              An audit opinion is only as strong as the auditor&apos;s understanding of the business
              behind it. Bin Ghannam Accountancy, Tax and Audit serves clients across the UAE&apos;s
              most demanding sectors — from RERA-regulated real estate and VARA-licensed virtual
              assets to family offices, financial-services firms, and FMCG groups — with partner-led
              engagements built around the rules, regulators, and risks specific to each industry.
            </p>
            <a className="button" href="/contact">
              Request a sector consultation <ArrowRight width={16} height={16} />
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
            </a>
          </Reveal>
        </div>
      </section>

<<<<<<< HEAD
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
=======
      <div className="jurisdiction-strip">
        <div><strong>Real Estate</strong>RERA &amp; escrow audit</div>
        <div><strong>Financial</strong>FSRA &amp; DIFC regulated</div>
        <div><strong>Family</strong>Offices &amp; holdings</div>
        <div><strong>Virtual Assets</strong>VARA-licensed firms</div>
        <div><strong>FMCG</strong>Trading &amp; logistics</div>
      </div>

      <section className="section">
        <div className="narrow">
          <Reveal>
            <h2>Why sector experience changes the engagement.</h2>
          </Reveal>
          <Reveal className="section-copy" delay={0.08}>
            <p>
              No two industries carry the same financial-reporting risk. A real-estate developer lives
              or dies by escrow controls and percentage-of-completion revenue; a fintech is judged on
              client-money segregation and FSRA conduct; a trading group turns on inventory and VAT
              across borders. A generalist auditor learns these on your time. We do not.
            </p>
            <p>
              Our partners and managers have spent careers inside these sectors — at Big Four firms,
              regulated institutions, and the boards of UAE groups. That experience shows up as a
              sharper risk assessment, fewer rounds of questions, and an audit file that withstands
              scrutiny from regulators, lenders, and parent jurisdictions alike.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section soft">
        <div className="narrow">
          <Reveal>
            <h2>Industries we serve</h2>
          </Reveal>
          <div className="service-lines">
            {sectors.map((sector, index) => (
              <Reveal className="muted-card" delay={index * 0.04} key={sector.title}>
                <div className="eyebrow">{`${String(index + 1).padStart(2, "0")} · ${sector.tag}`}</div>
                <h3>{sector.title}</h3>
                <p>{sector.body}</p>
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
              </Reveal>
            ))}
          </div>
        </div>
      </section>

<<<<<<< HEAD
=======
      <section className="section">
        <div className="narrow">
          <Reveal>
            <h2>What each sector demands</h2>
            <p className="section-subtitle">The primary regulatory focus we build into every engagement.</p>
          </Reveal>
          <Reveal className="filing-calendar" delay={0.08}>
            <div className="filing-row filing-head">
              <span>Sector</span>
              <span>Primary regulatory focus</span>
            </div>
            {obligations.map(([sector, focus]) => (
              <div className="filing-row" key={sector}>
                <span>{sector}</span>
                <span>{focus}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="narrow">
          <Reveal>
            <h2>Frequently asked questions about sector coverage</h2>
          </Reveal>
          <div className="faq-list">
            {faqs.map((faq) => (
              <Reveal className="faq" key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="consultation">
        <div className="container">
          <Reveal className="cta-panel">
            <h2>Speak to a sector specialist</h2>
            <p>
              Tell us about your business and we will introduce the partner who knows your industry.
              Forty-five minutes, no deck, no obligation, no fee for the first call — at our Dubai
              office, our Al Maryah Island office, or by video.
            </p>
            <a href="/contact" className="button">
              Request a sector consultation <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
      <SiteFooter />
    </main>
  );
}
