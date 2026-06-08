import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

// TEMPLATE: placeholder boilerplate. Review and finalise this copy with the
// firm (and legal counsel) before relying on it publicly.

export const metadata: Metadata = {
  title: "Privacy Policy | Bin Ghannam Accountancy, Tax and Audit",
  description:
    "How Bin Ghannam Accountancy, Tax and Audit collects, uses, and protects personal information submitted through this website.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      intro="This policy explains how Bin Ghannam Accountancy, Tax and Audit collects, uses, and safeguards the personal information you provide through this website."
      lastUpdated="June 2026"
      sections={[
        {
          heading: "Information we collect",
          body: [
            "When you submit the consultation or contact form, we collect the details you provide — typically your name, email address, telephone number, company or entity, and the substance of your enquiry.",
            "We do not collect special-category personal data through this website, and we ask that you do not include confidential client information in an initial enquiry."
          ]
        },
        {
          heading: "How we use your information",
          body: [
            "We use the information solely to respond to your enquiry, to assess whether a right-sized engagement is appropriate, and to maintain a record of our correspondence.",
            "We do not sell your information, and we do not use it for automated decision-making or marketing without your consent."
          ]
        },
        {
          heading: "Legal basis and consent",
          body: [
            "We process enquiry information on the basis of your consent and our legitimate interest in responding to prospective and existing clients. You may withdraw consent at any time by contacting us."
          ]
        },
        {
          heading: "Sharing and storage",
          body: [
            "Enquiry submissions are delivered to the firm by email and may be stored in secured systems operated by the firm or its service providers. Access is limited to partners and staff who need it to respond to you.",
            "Where a service provider processes data on our behalf, it does so under appropriate contractual safeguards."
          ]
        },
        {
          heading: "Retention",
          body: [
            "We retain enquiry information for as long as necessary to respond and to meet our professional and regulatory record-keeping obligations, after which it is securely deleted."
          ]
        },
        {
          heading: "Your rights",
          body: [
            "Subject to applicable UAE law, you may request access to, correction of, or deletion of the personal information we hold about you. To make a request, contact us using the details below."
          ]
        },
        {
          heading: "Contact",
          body: [
            "For any privacy question or request, email info@binghannam.com or write to our Dubai headquarters at Office 1003, 10th Floor, Latifa Tower, Sheikh Zayed Road, P.O. Box 23573, Dubai."
          ]
        }
      ]}
    />
  );
}
