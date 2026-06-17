import { ArrowRight } from "iconoir-react";
<<<<<<< HEAD
=======
import Link from "next/link";
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function CareerPage() {
  return (
    <main className="site-shell page-career">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Train where the standard is set</div>
            <h1>Careers</h1>
            <p>
              The ACCA Gold-tier Approved Employer status and ICAEW signatory standing are valuable
<<<<<<< HEAD
              both as a credibility signal for clients and as a recruiting magnet for trainees.
            </p>
          </Reveal>
=======
              both as a credibility signal for clients and as a recruiting magnet for trainees. This
              deserves a dedicated module on the homepage and a dedicated careers page.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="narrow">
          <Reveal>
            <h2>Train where the standard is set</h2>
            <p className="section-subtitle">
              Bin Ghannam Accountancy, Tax and Audit is recognised by ACCA as an Approved Employer at
              the Trainee Development Gold tier — the highest level of recognition the institute
              awards (ref. 27199690, valid to 31 December 2026) — and is an ICAEW signatory. ACCA
              trainees joining Bin Ghannam complete their qualification inside a partner-led practice
              working on engagements that include sovereign-affiliated entities, listed-group
              subsidiaries, and multinational inventory audits. The cases are not theoretical. Neither
              is the standard.
            </p>
            <div className="section-cta">
              <Link className="button" href="/#consultation">
                View open trainee positions <ArrowRight width={16} height={16} />
              </Link>
            </div>
          </Reveal>
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
        </div>
      </section>

      <section className="section">
        <div className="narrow centered-copy">
          <Reveal>
            <h2>Train where the standard is set</h2>
          </Reveal>
          <Reveal className="section-copy" delay={0.08}>
            <p>
              Bin Ghannam Accountancy, Tax and Audit is recognised by ACCA as an Approved Employer
              at the Trainee Development Gold tier and is an ICAEW signatory. ACCA trainee joiners
              complete their qualification inside a partner-led practice working on engagements
              that include sovereign-affiliated entities, listed-group subsidiaries, and
              multinational inventory audits.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <a className="button" href="mailto:info@binghannam.com">
              View open trainee positions <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
