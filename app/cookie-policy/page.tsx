import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

// TEMPLATE: placeholder boilerplate. Review and finalise this copy with the
// firm (and legal counsel) before relying on it publicly.

export const metadata: Metadata = {
  title: "Cookie Policy | Bin Ghannam Accountancy, Tax and Audit",
  description:
    "How Bin Ghannam Accountancy, Tax and Audit uses cookies and similar technologies on this website.",
  alternates: { canonical: "/cookie-policy" }
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Cookies"
      title="Cookie Policy"
      intro="This policy explains what cookies are, how this website uses them, and how you can control them."
      lastUpdated="June 2026"
      sections={[
        {
          heading: "What cookies are",
          body: [
            "Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work, to improve performance, and to provide information to site owners."
          ]
        },
        {
          heading: "Cookies we use",
          body: [
            "This website is a content site and uses only the strictly necessary cookies required for it to function and to remember basic preferences.",
            "We do not currently use advertising or cross-site tracking cookies. If we introduce analytics in future, we will update this policy and, where required, request your consent first."
          ]
        },
        {
          heading: "Managing cookies",
          body: [
            "You can control and delete cookies through your browser settings. Blocking strictly necessary cookies may affect how parts of the site function.",
            "Most browsers let you refuse cookies, delete existing cookies, or alert you when a cookie is set."
          ]
        },
        {
          heading: "Contact",
          body: [
            "For any question about this policy, email info@binghannam.com."
          ]
        }
      ]}
    />
  );
}
