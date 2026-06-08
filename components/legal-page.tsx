import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export type LegalSection = {
  heading: string;
  body: string[];
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  lastUpdated,
  sections
}: {
  eyebrow: string;
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">{eyebrow}</div>
            <h1>{title}</h1>
            <p>{intro}</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="narrow">
          <Reveal className="section-copy">
            <p>
              <em>Last updated: {lastUpdated}</em>
            </p>
            {sections.map((section, index) => (
              <div key={section.heading}>
                <h2 style={{ textAlign: "left", marginTop: index === 0 ? 0 : 28 }}>
                  {section.heading}
                </h2>
                {section.body.map((paragraph, paragraphIndex) => (
                  <p key={`${section.heading}-${paragraphIndex}`}>{paragraph}</p>
                ))}
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
