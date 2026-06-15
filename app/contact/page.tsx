import { ArrowRight } from "iconoir-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const offices = [
  {
    eyebrow: "Abu Dhabi · Abu Dhabi Global Market",
    title: "Al Maryah Island Office",
    lines: ["Al Maryah Island, Abu Dhabi Global Market", "+971 (0) 2 __ __", "adgm@binghannam.com", "Sunday — Thursday · 09:00 — 18:00 GST"]
  },
  {
    eyebrow: "Dubai · Headquarters",
    title: "Sheikh Zayed Road Office",
    lines: [
      "Office 1003, 10th Floor, Latifa Tower, Sheikh Zayed Road, P.O. Box 23573, Dubai",
      "+971 (0) 4 326 5455",
      "info@binghannam.com",
      "Sunday — Thursday · 09:00 — 18:00 GST"
    ]
  }
];

const partners = [
  ["Abdulla Bin Ghannam", "Founder & Chief Executive", "+971 50 651 6575", "abinghamnam@binghannamaa.com"],
  ["Sarfraz Khanani, FCA, ACMA", "Partner, Audit & Assurance", "+971 50 888 3590", "sarfraz.khanani@binghannam.com"],
  ["Muhammad Zahid Aziz, CPA", "Partner, Accounting & Taxation", "+971 55 188 4422", "zahid.aziz@binghannam.com"],
  ["Shakeel Ahmad (UK), CPA, FFA", "Director, UK Operations", "+44 7961 574 246", "shakeel.ahmad@binghannam.com"]
];

export default function ContactPage() {
  return (
    <main className="site-shell page-contact">
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Contact · Confidential consultation</div>
            <h1>Speak to a partner</h1>
            <p>
              Forty-five minutes with a partner. No fee. No obligation. No deck. We listen to your
              structure, your obligations, and your timeline.
            </p>
            <a className="button" href="#consultation">
              Request an ADGM consultation <ArrowRight width={16} height={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section" id="consultation">
        <div className="narrow centered-copy">
          <Reveal>
            <h2>Tell us about your situation</h2>
            <p className="section-subtitle">
              A partner will respond within one business hour, in English or Arabic, by your
              preferred channel.
            </p>
          </Reveal>
          <Reveal className="contact-panel" delay={0.08}>
            <h2>Tell us about your situation</h2>
            <p>A partner will respond within one business hour, in English or Arabic.</p>
            <ContactForm />
            <p className="form-footnote">
              Your inquiry is treated as confidential and will be reviewed by a named partner.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section compact-section">
        <div className="narrow contact-office-grid">
          <Reveal>
            <h2>Where to find us</h2>
          </Reveal>
          {offices.map((office) => (
            <Reveal className="office-card" key={office.title}>
              <div className="eyebrow">{office.eyebrow}</div>
              <h3>{office.title}</h3>
              {office.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section compact-section">
        <div className="narrow">
          <Reveal>
            <h2>Speak to a partner directly</h2>
            <p className="section-subtitle">
              For matters that warrant immediate partner contact, the four most senior members of
              the firm can be reached below.
            </p>
          </Reveal>
          <div className="partner-contact-grid">
            {partners.map(([name, role, phone, email]) => (
              <Reveal className="partner-contact-card" key={name}>
                <h3>{name}</h3>
                <div className="caption">{role}</div>
                <p>{phone}</p>
                <p>{email}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
