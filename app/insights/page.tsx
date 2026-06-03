import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function InsightsPage() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Insights</div>
            <h1>Regulatory notes for UAE entities.</h1>
            <p>
              Use this section for future articles on audit deadlines, UAE Corporate Tax, VAT,
              AML inspections, and free-zone compliance.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="narrow proof-grid">
          {["Corporate Tax readiness", "VAT refund reconsideration", "AML inspection preparation"].map(
            (title) => (
              <Reveal className="muted-card" key={title}>
                <div className="eyebrow">Coming soon</div>
                <h3>{title}</h3>
                <p>Article content can be connected to Supabase later through a posts table.</p>
                <Link className="button" href="/services/audit-assurance">Discuss this topic</Link>
              </Reveal>
            )
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
