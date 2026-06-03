import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, CheckCircleSolid, Trophy } from "iconoir-react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { servicePages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Bin Ghannam | ADGM Approved Accountants, Tax Advisors & Auditors in UAE",
  description:
    "Bin Ghannam Accountancy, Tax and Audit provides ADGM, DIFC, DMCC and UAE Mainland audit, tax, accounting, AML and advisory services from Abu Dhabi and Dubai.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Bin Ghannam Accountancy, Tax and Audit",
    description:
      "Partner-led audit, tax, accounting, AML and advisory services across ADGM, DIFC, DMCC and UAE Mainland.",
    url: "/",
    siteName: "Bin Ghannam",
    images: [
      {
        url: "/bin-ghannam-logo.png",
        width: 1254,
        height: 1254,
        alt: "Bin Ghannam logo"
      }
    ],
    locale: "en_AE",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Bin Ghannam | ADGM Approved Accountants, Tax Advisors & Auditors",
    description:
      "UAE audit, tax, accounting, AML and advisory services led by senior partners.",
    images: ["/bin-ghannam-logo.png"]
  }
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "Bin Ghannam Accountancy, Tax and Audit",
  url: "https://binghannam.com/",
  logo: "https://binghannam.com/bin-ghannam-logo.png",
  areaServed: ["Abu Dhabi", "Dubai", "United Arab Emirates"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 1003, 10th Floor, Latifa Tower, Sheikh Zayed Road",
    addressLocality: "Dubai",
    postalCode: "23573",
    addressCountry: "AE"
  },
  telephone: "+971 4 326 5455",
  email: "info@binghannam.com",
  serviceType: [
    "Audit and Assurance",
    "Corporate Tax",
    "VAT",
    "AML Compliance",
    "Accounting and Bookkeeping"
  ]
};

const introCards = [
  {
    title: "Desire",
    body:
      "Imagine running a UAE entity — or expanding into one — with the regulatory calendar settled, the audit file partner-reviewed, and the tax position reconciled before the deadline ever appears on your inbox.",
  },
  {
    title: "Obstacle",
    body:
      "The market presents a familiar dilemma. The largest global firms offer rigour at fees calibrated to FTSE balance sheets and engagement teams that change with every audit cycle. Smaller practices offer accessibility but rarely the regulatory depth required to satisfy an ADGM board, an inbound investor, or a parent-company auditor in London or Kuala Lumpur.",
  },
  {
    title: "Solution",
    body:
      "Bin Ghannam Accountancy, Tax and Audit was built for the space between. Eleven years on the ground in the UAE. Dedicated offices inside the Abu Dhabi Global Market and on Sheikh Zayed Road, Dubai. ADGM Approved Service Provider, ADGM Approved Auditor and Liquidator. DIFC Approved Auditor and Liquidator. UAE Ministry of Economy Authorised. Approved auditors across all seven Emirates and every major free zone.",
  },
  {
    title: "Engagement",
    body:
      "We invite a conversation, not a sales call. Forty-five minutes with a partner. No deck, no obligation. Let us discuss whether a right-sized approach to assurance is the appropriate fit for your portfolio.",
  },
];

const heroStats = [
  { label: "ADGM Approved", icon: CheckCircleSolid, className: "hero-card-top" },
  { label: "1000+ Clients", icon: BadgeCheck, className: "hero-card-middle" },
  { label: "11+ Years in UAE", icon: Trophy, className: "hero-card-bottom" }
];

const uaeMapRows = [
  "000000000000000000000000000000000001000000",
  "000000000000000000000000000000000001100000",
  "000000000000000000000000000000000001110000",
  "000000000000000000000000000000000011110000",
  "000000000000000000000000000000000111110000",
  "000000000000000000000000000000001111100000",
  "000000000000000000000000000000011111110000",
  "000000000000000000000000000000111111110000",
  "000000000000000000000000000001111111110000",
  "000000000000000000000000000011111111110000",
  "000000000000000000000000000111111111110000",
  "000000000000000000000000001111111101100000",
  "000000000000000000000000111111111101000000",
  "000000000000000000000000011111111110000000",
  "000000000000000000000000111111111100000000",
  "100000000000000000000110111111111100000000",
  "111000000111000000000111111111111110000000",
  "11100000111111111111111111111111111000000",
  "011110011111111111111111111111111110000000",
  "011111111111111111111111111111110000000000",
  "001111111111111111111111111111110000000000",
  "000111111111111111111111111111110000000000",
  "000011111111111111111111111111100000000000",
  "000001111111111111111111111111100000000000",
  "00000011111111111111111111111100000000000",
  "000000011111111111111111111111100000000000",
  "000000001111111111111111111111100000000000",
  "000000000111111111111111111111100000000000",
  "000000000000000111111111111111100000000000",
  "000000000000000000000000011111100000000000",
  "000000000000000000000000000000000000000000",
];

const jurisdictionCards = [
  {
    number: "01",
    title: "Abu Dhabi",
    text:
      "Dedicated office inside the Abu Dhabi Global Market on Al Maryah Island. ADGM Approved Service Provider, Approved Auditor, and Approved Liquidator.",
  },
  {
    number: "02",
    title: "Dubai",
    text:
      "Headquarters at Office 1003, Latifa Tower, Sheikh Zayed Road. DIFC Approved Auditor and Liquidator. Approved across DMCC, JAFZA, DAFZ, DSO, IFZA, and EMAAR Malls.",
  },
  {
    number: "03",
    title: "Sharjah",
    text:
      "Approved auditor for Hamriyah Free Zone and SAIF Zone. Mainland Sharjah engagements via Dubai HQ.",
  },
  {
    number: "04",
    title: "Ajman",
    text:
      "Approved auditor for Ajman Free Zone. Mainland Ajman engagements via Dubai HQ.",
  },
  {
    number: "05",
    title: "Ras Al Khaimah",
    text:
      "Approved auditor for RAKEZ. RAK mainland engagements via Dubai HQ.",
  },
  {
    number: "06",
    title: "Umm Al Quwain",
    text:
      "Mainland engagements covered via Dubai HQ; UAQ Free Trade Zone engagements on request.",
  },
  {
    number: "07",
    title: "Fujairah",
    text:
      "Mainland engagements covered via Dubai HQ; Fujairah Free Zone engagements on request.",
  },
];

const approvalLists = [
  {
    title: "Regulators & Authorities",
    items: [
      "ADGM Approved Service Provider",
      "ADGM Approved Auditor",
      "ADGM Approved Liquidator",
      "DIFC Approved Auditor",
      "DIFC Approved Liquidator",
      "UAE Ministry of Economy Authorised",
      "EMAAR Malls Appointed Auditor",
    ],
  },
  {
    title: "Free Zones",
    items: [
      "ADGM",
      "DIFC",
      "DMCC",
      "JAFZA",
      "DAFZ",
      "DSO",
      "IFZA",
      "SAIF Zone",
      "Hamriyah",
    ],
  },
  {
    title: "Banks, Bodies & Memberships",
    items: [
      "ICAEW Signatory",
      "ACCA Approved Employer Trainee Development Gold",
      "Dubai Islamic Bank panel",
      "Labuan FSA",
      "Dubai Land Department",
    ],
  },
];

const proofBrands = [
  "VELOCHE",
  "FOOTPRINT",
  "THE COFFEE LAB",
];

const proofItems = [
  {
    label: "Real estate brokerage",
    title: "AED 400,000 in penalties abated.",
    detail:
      "AML compliance remediation for a Dubai-licensed real estate brokerage. Programme rebuild, policy and procedure documentation, screening and training. Penalties reduced to nil through structured representation with the regulator.",
  },
  {
    label: "Real estate developer",
    title: "AED 1.1M VAT refund recovered in Q1 2026.",
    detail:
      "Reconsideration and reconstruction of a VAT refund claim outstanding since 2018. Position reviewed, supporting documentation rebuilt, voluntary disclosure prepared, and refund secured from the Federal Tax Authority within Q1 2026.",
  },
  {
    label: "Mubadala portfolio company",
    title: "Inventory count and fixed asset tagging.",
    detail:
      "Physical inventory count and fixed-asset tagging across Dubai and Abu Dhabi locations for a portfolio company within the Mubadala group.",
  },
];

const processSteps = [
  {
    label: "Confidential conversation",
    copy:
      "A 30-minute private meeting with a senior partner. We listen first, then review the structure and the issue before proposing the next steps.",
  },
  {
    label: "Written scope",
    copy:
      "We provide a clear, written scope and fixed fee before work starts, so there are no surprises later in the engagement.",
  },
  {
    label: "Engagement letter & KYC",
    copy:
      "The client engagement letter, regulatory filing and Know Your Customer review are all completed in parallel with the first meeting.",
  },
  {
    label: "Onboarding & calendar",
    copy:
      "We agree the delivery timeline and reporting milestones, then move into execution with the team that will manage your file.",
  },
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <SiteHeader />

      <section className="hero home-hero">
        <div className="container hero-grid">
          <Reveal className="hero-copy">
            <div className="eyebrow">Chartered Accountants & Auditors - ADGM - DIFC - DMCC - Mainland UAE</div>
            <h1>
              ADGM Approved Service Provider.
              <br />
              Trusted across the UAE.
            </h1>
            <p>
              Bin Ghannam Accountancy, Tax and Audit is an ADGM and DIFC Approved Service Provider
              with offices inside Abu Dhabi Global Market and on Sheikh Zayed Road, Dubai. We serve
              family offices, holding companies, SMEs, and international businesses across all
              industries and jurisdictions in the UAE.
            </p>
            <div className="hero-actions hero-actions-hero">
              <a className="button" href="#consultation">
                Speak with a partner <ArrowRight width={16} height={16} />
              </a>
              <a className="button secondary" href="#consultation">
                Speak directly to a partner
              </a>
              <Link className="outline-cta" href="/services/audit-assurance">
                Our services
              </Link>
            </div>
          </Reveal>

          <Reveal className="hero-visual" delay={0.08}>
            <div className="uae-map" aria-label="Pure CSS dotted UAE map">
              {uaeMapRows.map((row, rowIndex) =>
                row.split("").map((cell, columnIndex) => (
                  <span
                    aria-hidden="true"
                    className={cell === "1" ? "map-dot is-active" : "map-dot"}
                    key={`${rowIndex}-${columnIndex}`}
                  />
                ))
              )}
            </div>
            {heroStats.map((item) => {
              const Icon = item.icon;
              return (
                <div className={`hero-card ${item.className}`} key={item.label}>
                  <span className="hero-card-icon">
                    <Icon width={20} height={20} />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <div className="jurisdiction-strip">
        <div>
          <strong>ADGM</strong> Approved Service Provider
        </div>
        <div>
          <strong>ADGM</strong> Approved Auditor & Liquidator
        </div>
        <div>
          <strong>DIFC</strong> Approved Auditor & Liquidator
        </div>
        <div>
          <strong>UAE</strong> Ministry of Economy Authorised
        </div>
        <div>
          <strong>EMAAR</strong> Malls Appointed Auditor
        </div>
      </div>

      <section className="section section-intro">
        <div className="container intro-grid">
          <Reveal className="intro-copy">
            <h2>A senior partner in the room. Wherever the room is.</h2>
            <p>
              We take the executive-level experience of a partner and bring it to every engagement.
              Your firm gets the same disciplined scope, regulatory certainty and structured delivery
              that private clients expect from a market-leading UAE accountancy and advisory firm.
            </p>
            <p>
              Early conversations are designed to determine whether the right outcome is a tight
              client relationship or a discreet introduction. Either way, the first minutes are with
              a senior partner.
            </p>
              <Link href="#consultation" className="button">
              Speak with a partner <ArrowRight width={16} height={16} />
            </Link>
          </Reveal>
          <div className="intro-cards">
            {introCards.map((item) => (
              <Reveal className="intro-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="intro-cta">
            <a href="mailto:info@binghannam.com" className="button">
              Let's discuss your portfolio <ArrowRight width={16} height={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section section-services soft">
        <div className="container">
          <Reveal>
            <h2>Five service lines. One partner accountable to each.</h2>
          </Reveal>
          <div className="service-grid">
            {servicePages.slice(0, 5).map((service, index) => (
              <Reveal className="service-card" delay={index * 0.04} key={service.slug}>
                <div className="number">{String(index + 1).padStart(2, "0")}</div>
                <div className="eyebrow">{service.eyebrow.split("·")[0]}</div>
                <h3>{service.title}</h3>
                <p>{service.intro}</p>
                <Link href={`/services/${service.slug}`} className="button">
                  View service <ArrowRight width={16} height={16} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-jurisdictions">
        <div className="container">
          <Reveal>
            <h2>Approved across every UAE jurisdiction that matters.</h2>
            <p className="section-subtitle">
              Headquartered on Sheikh Zayed Road, Dubai, with a dedicated office on Al Maryah Island inside the Abu Dhabi Global Market. Approved auditors across all seven Emirates and every major free zone.
            </p>
          </Reveal>
          <div className="jurisdiction-cards">
            {jurisdictionCards.map((card) => (
              <Reveal className="jurisdiction-card" key={card.number}>
                <div className="jurisdiction-number">{card.number}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section approvals-section">
        <div className="container">
          <Reveal>
            <h2>Where we are approved.</h2>
          </Reveal>
          <div className="approval-grid">
            {approvalLists.map((group) => (
              <div className="approval-column" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="approval-panel">
            <div className="approval-card">
              <strong>ADGM</strong> Approved Service Provider with UAE mainland and free-zone credentials.
            </div>
            <div className="approval-card">
              <strong>DIFC</strong> Approved Auditor & Liquidator with specialist advisory capability.
            </div>
            <div className="approval-card">
              <strong>DMCC</strong> Approved audit support and corporate services for UAE trading businesses.
            </div>
          </div>
        </div>
      </section>

      <section className="section proof-section">
        <div className="container">
          <Reveal>
            <h2>Proof of Work</h2>
            <p className="proof-subtitle">
              Five concrete engagements, each leading with a number. Adjectives have been replaced with outcomes.
            </p>
          </Reveal>
          <div className="proof-row">
            <div className="proof-avatars" aria-hidden="true">
              <span className="proof-avatar">A</span>
              <span className="proof-avatar">B</span>
              <span className="proof-avatar">C</span>
              <span className="proof-avatar">D</span>
            </div>
            <div className="proof-summary">1000+ Customers</div>
          </div>
          <div className="proof-brands">
            {proofBrands.map((brand) => (
              <div className="proof-brand" key={brand}>
                {brand}
              </div>
            ))}
          </div>
          <div className="proof-grid">
            {proofItems.map((item) => (
              <Reveal className="proof-card" key={item.title}>
                <div className="proof-label">{item.label}</div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <Reveal>
            <h2>Why Bin Ghannam Accountancy, Tax and Audit.</h2>
          </Reveal>
          <div className="why-grid">
            {[
              "Partner-led, not partner-fronted",
              "Right-sized scope, fixed fee",
              "Two financial centres. One standard.",
              "Cross-jurisdiction credentials",
              "One relationship, five service lines",
              "Discretion as a default.",
              "International reach where it counts",
              "A training-grade practice",
              "Accountable, in writing",
            ].map((item, index) => (
              <Reveal className="service-card" delay={index * 0.03} key={item}>
                <div className="number">{String(index + 1).padStart(2, "0")}</div>
                <h3>{item}</h3>
                <p>
                  Every engagement is scoped, reviewed, and delivered with a named senior partner
                  accountable for the outcome.
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2>The Engagement Process.</h2>
          </Reveal>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <Reveal className="process-step" delay={index * 0.04} key={step.label}>
                <div className="step-number">{String(index + 1).padStart(2, "0")}</div>
                <h3>{step.label}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="consultation">
        <div className="container">
          <Reveal className="cta-panel">
            <h2>A confidential conversation, not a sales call.</h2>
            <p>
              We do not ask for your business. We invite a conversation with a partner about the
              right approach for your firm.
            </p>
            <a href="mailto:info@binghannam.com" className="button">
              Speak with partner <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
