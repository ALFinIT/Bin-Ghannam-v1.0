import { ArrowRight } from "iconoir-react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { servicePages } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Audit · Tax · Accounting · AML · Advisory</div>
            <h1>Five service lines. One partner accountable to each.</h1>
            <p>
              Every service line names the partner accountable. Every engagement is partner-led
              from first call to final opinion.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="narrow">
          <div className="service-lines">
            {servicePages.map((service, index) => (
              <Reveal className="muted-card" delay={index * 0.04} key={service.slug}>
                <div className="number">{String(index + 1).padStart(2, "0")}</div>
                <div className="eyebrow">{service.eyebrow.split("·")[0]}</div>
                <h3>{service.title}</h3>
                <p>{service.intro}</p>
                <Link className="button" href={`/services/${service.slug}`}>
                  Open service <ArrowRight width={16} height={16} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
