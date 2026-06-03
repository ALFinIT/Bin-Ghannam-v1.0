import { ArrowRight } from "iconoir-react";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { ServicePage } from "@/lib/site-data";

export function ServicePageTemplate({ page }: { page: ServicePage }) {
  return (
    <main className="site-shell service-detail-shell">
      <SiteHeader />
      <section className="hero service-hero">
        <div className="container">
          <Reveal>
            <div className="eyebrow">{page.eyebrow}</div>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
            <a className="button" href="mailto:info@binghannam.com">
              {page.cta} <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      {page.detailTitle || page.detail ? (
        <section className="section">
          <div className="narrow">
            {page.detailTitle ? (
              <Reveal>
                <h2>{page.detailTitle}</h2>
              </Reveal>
            ) : null}
            <Reveal className="section-copy" delay={0.08}>
              {page.detail?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="narrow">
          <Reveal>
            <h2>What we deliver</h2>
          </Reveal>
          <div className="deliver-grid">
            {page.deliverables.map((item, index) => (
              <Reveal className="service-card" delay={index * 0.04} key={item.title}>
                <div className="number">{String(index + 1).padStart(2, "0")}</div>
                <div className="label">{item.label}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
          {!page.faqs ? (
            <div className="center-action">
              <a className="button" href="mailto:info@binghannam.com">
                {page.cta}
              </a>
            </div>
          ) : null}
        </div>
      </section>

      {page.faqs ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="narrow">
            <Reveal>
              <h2>FAQ</h2>
            </Reveal>
            <div className="faq-list">
              {page.faqs.map((faq) => (
                <Reveal className="faq" key={faq.q}>
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </Reveal>
              ))}
            </div>
            <div className="center-action">
              <a className="button" href="mailto:info@binghannam.com">
                {page.cta} <ArrowRight width={16} height={16} />
              </a>
            </div>
          </div>
        </section>
      ) : null}

      <SiteFooter />
    </main>
  );
}
