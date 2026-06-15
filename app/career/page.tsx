import { ArrowRight } from "iconoir-react";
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
              both as a credibility signal for clients and as a recruiting magnet for trainees.
            </p>
          </Reveal>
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
