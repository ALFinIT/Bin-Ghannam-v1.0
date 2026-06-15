export const footerOffices = {
  abuDhabi: {
    title: "Abu Dhabi · Abu Dhabi Global Market",
    lines: ["Al Maryah Island · Abu Dhabi Global Market", "+971 (0) 2 __ __"]
  },
  dubai: {
    title: "Dubai · Headquarters",
    lines: [
      "Office 1003, 10th Floor, Latifa Tower, Sheikh Zayed Road, P.O. Box 23573",
      "+971 (0) 4 326 5455",
      "info@binghannam.com"
    ]
  }
};

export type ServiceItem = {
  label: string;
  title: string;
  body: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type ServicePage = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  cta: string;
  detailTitle?: string;
  detail?: string[];
  deliverables: ServiceItem[];
  faqs?: FaqItem[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "audit-assurance",
    eyebrow: "Audit & Assurance · Partner-led across the UAE",
    title: "Audit & Assurance. Partner-led across the UAE",
    intro:
      "Bin Ghannam Accountancy, Tax and Audit delivers statutory audits, group consolidations, special-purpose audits, and forensic and inventory audits across ADGM, DIFC, DMCC, all UAE free zones, and Mainland. Every file is partner-reviewed; every opinion is senior-signed.",
    cta: "Speak to an audit partner",
    detailTitle: "Why ADGM-, DIFC- and free-zone-registered entities choose us.",
    detail: [
      "An auditor is not interchangeable. The ADGM Registration Authority, the DIFC, the UAE Ministry of Economy, and the major free zones each maintain their own approved-auditor lists, with their own indemnity, technical, and quality-system requirements. We hold approved-auditor status with all of them.",
      "Behind the credentials, the methodology is what audit committees actually evaluate. We work to International Standards on Auditing, with IFRS-aligned working papers and partner sign-off at every level. The same standard applies to a single-entity holding company as to a sovereign-affiliated group consolidation."
    ],
    deliverables: [
      {
        label: "Statutory audit",
        title: "Statutory audit and assurance",
        body: "Annual statutory audits filed to the relevant regulator within the prescribed deadline. Group consolidations across mixed ADGM / DIFC / Mainland / free-zone / international entities. IFRS-aligned. Partner-led."
      },
      {
        label: "Group consolidations",
        title: "Group consolidations",
        body: "Multi-entity consolidations under IFRS, with translation between subsidiary GAAPs where parent reporting requires it. Engagement experience across SAP, Oracle, Sage, and bespoke ERP environments."
      },
      {
        label: "Inventory audit",
        title: "Inventory and stock-count audits",
        body: "Independent physical inventory verification across multi-site groups. Engagement references include Johnson & Johnson UAE and a Mubadala portfolio company."
      },
      {
        label: "Fixed asset audit",
        title: "Fixed-asset verification and tagging",
        body: "Asset register reconstruction, physical tagging methodology, and recurring count protocols designed to survive parent-company review."
      },
      {
        label: "Forensic audit",
        title: "Forensic audits and investigations",
        body: "Investigative audit work where management or regulators have identified specific concerns. Conducted with the discretion the situation demands."
      },
      {
        label: "Special-purpose audit",
        title: "Special-purpose audits",
        body: "Bank-mandated audits, M&A diligence audits, escrow audits, and other engagement-specific assurance work outside the annual statutory cycle."
      }
    ],
    faqs: [
      {
        q: "Q1. How are audit fees calculated?",
        a: "Fees are scoped to entity complexity, number of subsidiaries, jurisdictions, transaction volume, and regulatory regime. Each engagement is quoted with a written fixed fee before any work begins."
      },
      {
        q: "Q2. Will the same partner lead my engagement every year?",
        a: "Yes, until the regulator-mandated rotation period requires otherwise. For most engagements, that is a multi-year continuous partner relationship."
      },
      {
        q: "Q3. Do you accept inbound audit work from UK or Malaysian parents?",
        a: "Yes. The firm's UK and Malaysia offices coordinate parent-company reporting where the parent requires it."
      }
    ]
  },
  {
    slug: "corporate-tax",
    eyebrow: "UAE Corporate Tax · Registration · Returns · QFZP · Transfer Pricing",
    title:
      "UAE Corporate Tax — registered, filed, and Qualifying Free Zone Person assessed by senior partners.",
    intro:
      "The UAE Corporate Tax regime, effective from 1 June 2023, has changed the tax position of every UAE entity. We provide the full Corporate Tax service: registration, return filing, QFZP assessment, transfer pricing documentation, voluntary disclosure, and dispute resolution.",
    cta: "Speak to a tax partner",
    detailTitle: "Why this is more than registration and filing.",
    detail: [
      "Many entities have approached UAE Corporate Tax as an administrative compliance exercise: register with the FTA, file the return, pay the 9 percent. For family offices, holding companies, and free-zone entities, that is materially under-scoping the work.",
      "Transfer pricing for intra-group flows is now an enforceable obligation, not a documentation formality. The voluntary disclosure regime offers a structured way to remediate historical positions before they become enforcement."
    ],
    deliverables: [
      {
        label: "Registration",
        title: "Corporate Tax registration.",
        body: "FTA registration within the prescribed deadline. We confirm your specific registration deadline and complete the filing."
      },
      {
        label: "QFZP",
        title: "Qualifying Free Zone Person assessment.",
        body: "A formal four-test assessment of whether your free-zone entity qualifies for the 0 percent rate on qualifying income, including substance, qualifying income, de-minimis, and transfer-pricing tests."
      },
      {
        label: "Returns",
        title: "Annual Corporate Tax return filing.",
        body: "Return preparation and filing within nine months of financial year-end, with reconciliation of book-to-tax adjustments."
      },
      {
        label: "Transfer pricing",
        title: "Transfer pricing documentation.",
        body: "Master file, local file, and country-by-country reporting where applicable, plus review of intra-group pricing."
      },
      {
        label: "Dispute",
        title: "Voluntary disclosure, penalty waiver, and dispute resolution.",
        body: "Where a position has been misstated or a deadline missed, we prepare submissions, manage FTA correspondence, and represent the position through resolution."
      }
    ],
    faqs: [
      {
        q: "Q1. My entity is in a free zone. Do I still pay Corporate Tax?",
        a: "Probably yes, on some portion of income. The QFZP assessment determines what qualifies and what does not."
      },
      {
        q: "Q2. What happens if I miss the registration deadline?",
        a: "A flat AED 10,000 administrative penalty. Late registration is one of the most common Corporate Tax errors we see."
      },
      {
        q: "Q3. Can you handle the transfer pricing element if my parent is in the UK?",
        a: "Yes. Our UK office coordinates with HMRC-aligned transfer pricing requirements where the parent is UK-based."
      }
    ]
  },
  {
    slug: "vat",
    eyebrow: "UAE VAT · Registration · Returns · Refund · Reconsideration",
    title: "UAE VAT — when the FTA says no, we reopen the file.",
    intro:
      "Bin Ghannam Accountancy, Tax and Audit recovered an AED 1.1 million VAT refund in Q1 2026 for a real-estate developer whose claim had been outstanding since 2018. We provide the full VAT service across the UAE.",
    cta: "Reopen my VAT refund",
    detailTitle: "A real engagement in detail",
    detail: [
      "A real-estate developer in Dubai had filed a VAT refund claim in 2018. The claim was rejected. Three subsequent attempts to reopen the file with the FTA had failed.",
      "We reviewed the position against the 2018 VAT Executive Regulations, reconstructed supporting documentation, and secured the AED 1,113,420 refund from the Federal Tax Authority within Q1 2026.",
      "The work was technical, partner-led, and entirely documented. It is not unique. There are stalled or denied VAT refund claims sitting on the books of UAE entities that, with the right partner-led reopening, are recoverable."
    ],
    deliverables: [
      {
        label: "Registration",
        title: "VAT registration and de-registration",
        body: "Registration where the entity exceeds the AED 375,000 mandatory threshold or elects voluntary registration. De-registration where the entity is winding down or dropping below threshold."
      },
      {
        label: "Returns",
        title: "VAT return filing.",
        body: "Quarterly or monthly returns per FTA categorisation. Reconciliation, supporting documentation, and audit-ready workpapers retained for the regulatory retention period."
      },
      {
        label: "Refund",
        title: "VAT refund claims and reconsideration",
        body: "Refund preparation for stalled claims, including reconsideration of denied positions. Engagement reference: AED 1.1M recovered Q1 2026."
      },
      {
        label: "Health check",
        title: "VAT health check",
        body: "Independent review of an entity's VAT position, identifying both exposure and unclaimed input tax. Often the first step before a regulatory inquiry or a sale process."
      },
      {
        label: "Disclosure",
        title: "Voluntary disclosure and penalty waiver.",
        body: "Where a return has been misstated, we prepare and submit the disclosure, manage FTA correspondence, and represent through resolution."
      }
    ]
  },
  {
    slug: "aml",
    eyebrow: "AML Compliance · Programmes · MLRO · Inspection Support",
    title: "AML compliance — AED 400,000 in penalties abated through programme remediation.",
    intro:
      "Anti-money-laundering compliance is no longer a documentation exercise. UAE regulators now actively inspect AML programmes and penalise where programmes fail to meet the regulator's standard.",
    cta: "Speak to an AML partner",
    detailTitle: "A real engagement in detail",
    detail: [
      "A Dubai-licensed real-estate brokerage had been inspected by the regulator. The inspection found multiple AML programme failures: incomplete client KYC, missing screening protocols, undocumented training, and no formally appointed MLRO.",
      "We rebuilt the programme and represented the brokerage through the penalty-waiver process. All AED 400,000 in penalties were abated.",
      "The programme is now operating to a standard the regulator confirmed at follow-up inspection. The work was completed inside a single engagement letter with a fixed fee."
    ],
    deliverables: [
      {
        label: "Programme build",
        title: "AML programme build and remediation",
        body: "Full programme construction, including risk assessment, policies and procedures, screening tools, training programmes, and ongoing monitoring frameworks."
      },
      {
        label: "MLRO",
        title: "Outsourced MLRO and Compliance Officer secondment",
        body: "Qualified MLRO and Compliance Officer functions seconded into your entity, with appropriate licence registration where the regulator requires it."
      },
      {
        label: "Inspection",
        title: "Regulatory inspection support and representation",
        body: "Pre-inspection readiness review, on-site inspection support, and post-inspection representation through the penalty and remediation process."
      },
      {
        label: "Training",
        title: "AML training programmes",
        body: "In-person and online training programmes for client-facing staff, with certifications maintained against the regulator's expected frequency."
      }
    ]
  },
  {
    slug: "accounting",
    eyebrow: "Accounting · Bookkeeping · Outsourced Finance · Payroll",
    title: "Bookkeeping, MIS, and outsourced finance — calibrated to the size of your business.",
    intro:
      "For SMEs, family offices, and holding structures whose internal finance team is one or two people, we provide the outsourced equivalent of a full finance function: IFRS-compliant bookkeeping, monthly management reporting, payroll outsourcing, asset management, and outsourced financial controllership.",
    cta: "Speak to an accounting partner",
    deliverables: [
      {
        label: "Bookkeeping",
        title: "IFRS-compliant bookkeeping",
        body: "Daily, weekly, or monthly transaction recording in compliance with IFRS and UAE Federal Tax Authority retention requirements."
      },
      {
        label: "MIS",
        title: "Management Information System (MIS) reporting",
        body: "Monthly management reporting calibrated to the entity's decision needs. P&L by department, segment, or jurisdiction. Cash-flow forecasting. Variance analysis against budget."
      },
      {
        label: "Payroll",
        title: "Payroll outsourcing",
        body: "Full payroll administration including WPS-compliant salary disbursement, end-of-service gratuity tracking, leave management, and statutory deductions."
      },
      {
        label: "Outsourced finance",
        title: "Outsourced finance function",
        body: "For entities that need finance leadership without a full-time finance director: bookkeeping, MIS, payroll, audit liaison, and tax filing through a single outsourced engagement."
      },
      {
        label: "Asset management",
        title: "Asset management and tagging",
        body: "Fixed-asset register construction and maintenance, physical tagging, and recurring count protocols."
      }
    ]
  }
];

export const getServicePage = (slug: string) =>
  servicePages.find((page) => page.slug === slug);
