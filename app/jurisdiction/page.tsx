import { ArrowRight } from "iconoir-react";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

<<<<<<< HEAD
const adgmServices = [
  {
    label: "Audit",
    title: "ADGM Statutory Audit & Assurance",
    body:
      "Annual statutory audits under International Standards on Auditing, with reports filed to the ADGM Registration Authority by the deadline."
  },
  {
    label: "Liquidator",
    title: "ADGM Approved Liquidator Services",
    body:
      "Approved Liquidators under the ADGM Insolvency Regulations, including solvent and insolvent liquidations."
  },
  {
    label: "Tax",
    title: "ADGM Corporate Tax & VAT",
    body:
      "Corporate Tax registration, return filing, QFZP assessment, transfer pricing documentation, VAT registration, returns, and refund claims."
  },
  {
    label: "MLRO",
    title: "ADGM Outsourced Compliance Officer & MLRO",
    body:
      "Secondment of qualified Compliance Officer and MLRO functions for FSRA-regulated firms and non-regulated ADGM entities."
  },
  {
    label: "SPV",
    title: "ADGM SPV & Holding Structure Audit",
    body:
      "Special audit experience with single- and multi-entity structures used for asset holding, family wealth, and joint-venture vehicles."
  },
  {
    label: "Formation",
    title: "ADGM Company Formation & Restructuring",
    body:
      "Incorporation support, post-incorporation compliance, share capital restructuring, and entity migration into and out of ADGM."
  }
];

const calendarRows = [
  ["Annual return to ADGM Registration Authority", "On anniversary of incorporation"],
  ["FSRA regulatory return (regulated firms)", "Quarterly and annually per licence"],
  ["Quarterly and annually per licence", "Within 9 months of financial year-end"],
  ["Economic Substance Report (where applicable)", "Within 12 months of financial year-end"]
];

const faqs = [
  ["Q1. Are you on the ADGM Approved Service Provider list?", "Yes. Bin Ghannam Accountancy, Tax and Audit is a registered Approved Service Provider with the Abu Dhabi Global Market."],
  ["Q2. Do you have an office inside ADGM?", "Yes. We operate from Al Maryah Island, in addition to our Dubai headquarters on Sheikh Zayed Road."],
  ["Q3. Can you act as Approved Liquidator for an ADGM entity?", "Yes. We are designated Approved Liquidators under the ADGM Insolvency Regulations 2022."],
  ["Q4. What is the ADGM audit submission deadline?", "Annual financial statements with auditor's report must usually be filed within six months of financial year-end."],
  ["Q5. Do ADGM Special Purpose Vehicles require an annual audit?", "Most ADGM SPVs are required to maintain audited annual financial statements unless they qualify for a specific exemption."],
  ["Q6. What does an ADGM audit cost?", "Fees are scoped to entity complexity, transaction volume, and reporting requirements. Every engagement is quoted in writing."],
  ["Q7. Are you indemnity insured for ADGM engagements?", "Yes. Professional indemnity insurance is in place for ADGM engagements."]
=======
const services = [
  {
    tag: "Audit",
    title: "ADGM Statutory Audit & Assurance",
    body:
      "Annual statutory audits under International Standards on Auditing (ISA), with reports filed to the ADGM Registration Authority by the deadline. Group consolidations across mixed ADGM / Mainland / international entities. Independent auditor's reports for SPVs, family offices, holding companies, and regulated firms.",
  },
  {
    tag: "Liquidator",
    title: "ADGM Approved Liquidator Services",
    body:
      "Approved Liquidators under the ADGM Insolvency Regulations 2022. Solvent and insolvent liquidations, voluntary winding-up, and members' voluntary liquidations for ADGM-registered entities. Coordination with the ADGM Registration Authority and FSRA where regulated firms are involved.",
  },
  {
    tag: "Tax",
    title: "ADGM Corporate Tax & VAT",
    body:
      "UAE Corporate Tax registration, return filing, and Qualifying Free Zone Person (QFZP) assessment for ADGM entities. Transfer pricing documentation for intra-group flows. VAT registration, return filing, and refund claims with the FTA.",
  },
  {
    tag: "MLRO",
    title: "ADGM Outsourced Compliance Officer & MLRO",
    body:
      "Secondment of qualified Compliance Officer and Money Laundering Reporting Officer functions for FSRA-regulated firms. Ongoing AML programme management, suspicious-activity reporting protocol, and inspection support.",
  },
  {
    tag: "SPV",
    title: "ADGM SPV & Holding Structure Audit",
    body:
      "Specialist audit experience with the ADGM SPV regime — single- and multi-entity structures used for asset holding, family wealth, and joint-venture vehicles. We understand the common errors in SPV opening balances and the documentation FSRA expects on the audit file.",
  },
  {
    tag: "Formation",
    title: "ADGM Company Formation & Restructuring",
    body:
      "Incorporation support, post-incorporation compliance, share capital restructuring, and entity migration into and out of ADGM.",
  },
];

const filingCalendar = [
  ["Annual return to ADGM Registration Authority", "On anniversary of incorporation"],
  ["Audited financial statements", "Within 6 months of financial year-end"],
  ["UAE Corporate Tax return", "Within 9 months of the tax-period end"],
  ["FSRA regulatory return (regulated firms)", "Quarterly and annually per licence"],
  ["Economic Substance Report (where applicable)", "Within 12 months of financial year-end"],
];

const faqs = [
  {
    q: "Q1. Are you on the ADGM Approved Service Provider list?",
    a: "Yes. Bin Ghannam Accountancy, Tax and Audit is a registered Approved Service Provider with the Abu Dhabi Global Market. The current ASP list is published on the ADGM Registration Authority website; we appear under Accounting & Audit Services.",
  },
  {
    q: "Q2. Do you have an office inside ADGM?",
    a: "Yes — a dedicated office on Al Maryah Island, in addition to our Dubai headquarters on Sheikh Zayed Road. Partners attend ADGM meetings in person.",
  },
  {
    q: "Q3. Can you act as Approved Liquidator for an ADGM entity?",
    a: "Yes. We are designated Approved Liquidators under the ADGM Insolvency Regulations 2022, for both solvent and insolvent windings-up.",
  },
  {
    q: "Q4. What is the ADGM audit submission deadline?",
    a: "Annual financial statements with auditor's report must be filed within six months of the entity's financial year-end. For most entities running a calendar year, this is 30 June; entities with a 31 March year-end (common for ADGM-registered SPVs) file by 30 September.",
  },
  {
    q: "Q5. Do ADGM Special Purpose Vehicles (SPVs) require an annual audit?",
    a: "Yes — most ADGM SPVs are required to maintain audited annual financial statements unless they qualify for a specific exemption. We can confirm your specific obligation in a fifteen-minute call.",
  },
  {
    q: "Q6. What does an ADGM audit cost?",
    a: "Fees are scoped to entity complexity — number of subsidiaries, jurisdictions, transaction volume — not to a packaged tier. Engagements are quoted with a written, fixed fee before work begins. Indicative ADGM SPV audit fees typically begin in the mid-five-figure AED range; group audits scale from there.",
  },
  {
    q: "Q7. Are you indemnity insured for ADGM engagements?",
    a: "Yes. Professional indemnity insurance of AED 3 million is in place specifically for ADGM engagements, in addition to AED 1.5 million for Dubai engagements.",
  },
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
];

export default function JurisdictionPage() {
  return (
    <main className="site-shell page-jurisdiction">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Abu Dhabi Global Market · Approved Service Provider</div>
            <h1>ADGM Approved Auditor and Liquidator with an Office Inside the Abu Dhabi Global Market.</h1>
            <p>
<<<<<<< HEAD
              Bin Ghannam Accountancy, Tax and Audit holds Approved Service Provider designation
              with the Abu Dhabi Global Market and operates a dedicated office on Al Maryah Island.
            </p>
            <a className="button" href="mailto:info@binghannam.com">
=======
              Bin Ghannam Accountancy, Tax and Audit holds Approved Service Provider designation with
              the Abu Dhabi Global Market and operates a dedicated office on Al Maryah Island. We are
              also Approved Liquidators under the ADGM insolvency framework. For ADGM-registered
              entities — special purpose vehicles, holding companies, family offices, and regulated
              firms — we provide partner-led audit, Corporate Tax, and advisory services calibrated to
              the standard the regulator expects.
            </p>
            <a className="button" href="#consultation">
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
              Request an ADGM consultation <ArrowRight width={16} height={16} />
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
        <div className="narrow">
          <Reveal>
            <h2>Why ADGM-registered entities choose Bin Ghannam.</h2>
          </Reveal>
          <Reveal className="section-copy" delay={0.08}>
            <p>
<<<<<<< HEAD
              The Abu Dhabi Global Market operates to a higher regulatory standard than most UAE
              free zones. Its English common-law framework, FSRA oversight, and direct alignment
              with international financial-centre conventions mean an ADGM auditor is not
              interchangeable with a mainland or volume free-zone practitioner.
            </p>
            <p>
              We have been Approved Service Provider with the ADGM since the early years of the
              Centre's expansion. The work we deliver inside ADGM spans SPVs, family-office
              structures, holding companies, and regulated firms.
=======
              The Abu Dhabi Global Market operates to a higher regulatory standard than most UAE free
              zones. Its English common-law framework, FSRA oversight, and direct alignment with
              international financial-centre conventions mean an ADGM auditor is not interchangeable
              with a Mainland or volume free-zone practitioner. The audit file must withstand both UAE
              and parent-jurisdiction scrutiny.
            </p>
            <p>
              We have been Approved Service Provider with the ADGM since the early years of the
              Centre's expansion. The work we deliver inside ADGM — for SPVs, family-office
              structures, holding companies, and regulated firms — accounts for a meaningful share of
              our annual engagements. The dedicated Al Maryah Island office means our partners attend
              ADGM meetings and inspections in person.
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section compact-section">
        <div className="narrow">
          <Reveal>
            <h2>ADGM services we deliver</h2>
          </Reveal>
<<<<<<< HEAD
          <div className="adgm-service-grid">
            {adgmServices.map((service, index) => (
              <Reveal className="muted-card" delay={index * 0.03} key={service.title}>
                <div className="eyebrow">{String(index + 1).padStart(2, "0")} · {service.label}</div>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
=======
          <div className="service-lines">
            {services.map((service, index) => (
              <Reveal className="muted-card" delay={index * 0.04} key={service.title}>
                <div className="eyebrow">{`${String(index + 1).padStart(2, "0")} · ${service.tag}`}</div>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <Reveal>
            <h2>ADGM filing calendar — the dates that matter</h2>
            <p className="section-subtitle">Key compliance deadlines for ADGM-registered entities.</p>
          </Reveal>
          <Reveal className="filing-calendar" delay={0.08}>
            <div className="filing-row filing-head">
              <span>Filing requirement</span>
              <span>Deadline</span>
            </div>
            {filingCalendar.map(([item, deadline]) => (
              <div className="filing-row" key={item}>
                <span>{item}</span>
                <span>{deadline}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="narrow">
          <Reveal>
            <h2>Frequently asked questions about ADGM audit</h2>
          </Reveal>
          <div className="faq-list">
            {faqs.map((faq) => (
              <Reveal className="faq" key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact-section">
        <div className="narrow">
          <Reveal>
            <h2>ADGM filing calendar — the dates that matter</h2>
            <p className="section-subtitle">Key compliance deadlines for ADGM-registered entities.</p>
          </Reveal>
          <div className="filing-table">
            {calendarRows.map(([label, value]) => (
              <div className="filing-row" key={label}>
                <strong>{label}</strong>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact-section">
        <div className="narrow">
          <Reveal>
            <h2>Frequently asked questions about ADGM audit</h2>
          </Reveal>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <Reveal className="faq" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="cta-panel">
            <h2>Speak to an ADGM partner</h2>
            <p>
<<<<<<< HEAD
              We invite a confidential conversation. Forty-five minutes with a partner. No deck,
              no obligation, no fee for the first call.
            </p>
            <a className="button" href="mailto:info@binghannam.com">
=======
              We invite a confidential conversation. Forty-five minutes with a partner. No deck, no
              obligation, no fee for the first call. We can meet at our Al Maryah Island office, our
              Dubai office, or by video.
            </p>
            <a href="mailto:info@binghannam.com" className="button">
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
              Request an ADGM consultation <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
