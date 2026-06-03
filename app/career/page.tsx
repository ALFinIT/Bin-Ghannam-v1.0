import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function CareerPage() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="section">
        <div className="container">
          <h1>Career opportunities</h1>
          <p>
            We are building a partner-led UAE accountancy and audit practice with senior ownership of every engagement.
            Please get in touch for current opportunities.</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
