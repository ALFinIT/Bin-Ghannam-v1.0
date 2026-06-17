import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

<<<<<<< HEAD
const insightSeeds = [
=======
const topicSeeds = [
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
  "Qualifying Free Zone Person status: what it actually requires, and where most entities fail the test.",
  "VAT refunds outstanding since 2018: how to reopen, restructure, and recover.",
  "Transfer pricing for UAE family offices: when intra-group flows become a Corporate Tax exposure.",
  "AML programmes for real-estate brokerages: the documentation regulators actually inspect.",
  "Inventory audit for multi-site groups: protocols that survive a parent-company review.",
  "RERA escrow audits: a property-developer's calendar.",
  "Choosing your approved auditor by free zone: a practical reference for ADGM, DIFC, DMCC, and JAFZA.",
<<<<<<< HEAD
  "The UAE audit calendar — the dates a CFO should mark in January."
=======
  "The UAE audit calendar — the dates a CFO should mark in January.",
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
];

export default function InsightsPage() {
  return (
    <main className="site-shell page-insights">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
<<<<<<< HEAD
            <div className="eyebrow">Eight evergreen articles for the insights section</div>
=======
            <div className="eyebrow">Eight standing articles in the Insights section</div>
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
            <h1>Insights · Topic Seeds</h1>
            <p>
              Each is a real question we know prospects ask, written in the calibrated voice — not
              listicles or SEO bait. Each topic targets one specific search term and is designed to
              convert organic traffic into consultation requests.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
<<<<<<< HEAD
        <div className="container insight-list">
          {insightSeeds.map((seed, index) => (
            <Reveal className="insight-item" delay={index * 0.03} key={seed}>
              <div className="number">{String(index + 1).padStart(2, "0")}</div>
              <p>{seed}</p>
            </Reveal>
          ))}
=======
        <div className="narrow">
          <div className="insights-grid">
            {topicSeeds.map((topic, index) => (
              <Reveal className="muted-card insight-card" delay={index * 0.04} key={topic}>
                <div className="number">{String(index + 1).padStart(2, "0")}</div>
                <p>{topic}</p>
              </Reveal>
            ))}
          </div>
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
