import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

// TEMPLATE: placeholder boilerplate. Review and finalise this copy with the
// firm (and legal counsel) before relying on it publicly.

export const metadata: Metadata = {
  title: "Terms of Engagement | Bin Ghannam Accountancy, Tax and Audit",
  description:
    "The general terms on which Bin Ghannam Accountancy, Tax and Audit provides professional services and operates this website.",
  alternates: { canonical: "/terms" }
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal · Terms"
      title="Terms of Engagement"
      intro="These general terms describe how Bin Ghannam Accountancy, Tax and Audit provides professional services. Specific engagements are governed by a separate written engagement letter, which takes precedence."
      lastUpdated="June 2026"
      sections={[
        {
          heading: "Scope of services",
          body: [
            "We provide audit, tax, accounting, AML, and advisory services to clients across the UAE and internationally. The precise scope of any engagement is defined in a written engagement letter agreed before work begins.",
            "Information on this website is general in nature and does not constitute professional advice. No client relationship is created by visiting this site or submitting an enquiry."
          ]
        },
        {
          heading: "Engagement letters",
          body: [
            "Every engagement is documented in a written engagement letter that sets out the scope, deliverables, responsibilities, and fees. Where this website and an engagement letter differ, the engagement letter governs."
          ]
        },
        {
          heading: "Fees",
          body: [
            "Fees are scoped to the complexity of each engagement and quoted as a written, fixed fee before work starts. We do not begin chargeable work without an agreed scope."
          ]
        },
        {
          heading: "Confidentiality",
          body: [
            "We treat client and prospective-client information as confidential and handle it in accordance with our professional obligations and applicable UAE law."
          ]
        },
        {
          heading: "Professional standards",
          body: [
            "Our work is performed in accordance with applicable International Standards on Auditing, IFRS, and the requirements of the relevant UAE regulators and approved-auditor frameworks under which we are registered."
          ]
        },
        {
          heading: "Liability",
          body: [
            "Our liability in respect of any engagement is governed by the terms of the applicable engagement letter and is subject to the professional-indemnity arrangements maintained by the firm."
          ]
        },
        {
          heading: "Governing law and contact",
          body: [
            "These terms are governed by the laws of the United Arab Emirates. For any question, email info@binghannam.com or contact our Dubai headquarters on +971 (0) 4 326 5455."
          ]
        }
      ]}
    />
  );
}
