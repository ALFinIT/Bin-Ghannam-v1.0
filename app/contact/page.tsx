import { ArrowRight } from "iconoir-react";
<<<<<<< HEAD
import { ContactForm } from "@/components/contact-form";
=======
import { ContactPageForm } from "@/components/contact-page-form";
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const offices = [
  {
<<<<<<< HEAD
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
=======
    region: "Abu Dhabi · Abu Dhabi Global Market",
    name: "Al Maryah Island Office",
    lines: ["Al Maryah Island, Abu Dhabi Global Market"],
    phone: "+971 (0) 2 000 0000",
    email: "adgm@binghannam.com",
    hours: "Sunday – Thursday · 09:00 – 18:00 GST"
  },
  {
    region: "Dubai · Headquarters",
    name: "Sheikh Zayed Road Office",
    lines: ["Office 1003, 10th Floor, Latifa Tower", "Sheikh Zayed Road, P.O. Box 23573, Dubai"],
    phone: "+971 (0) 4 326 5455",
    email: "info@binghannam.com",
    hours: "Sunday – Thursday · 09:00 – 18:00 GST"
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
  }
];

const partners = [
<<<<<<< HEAD
  ["Abdulla Bin Ghannam", "Founder & Chief Executive", "+971 50 651 6575", "abinghamnam@binghannamaa.com"],
  ["Sarfraz Khanani, FCA, ACMA", "Partner, Audit & Assurance", "+971 50 888 3590", "sarfraz.khanani@binghannam.com"],
  ["Muhammad Zahid Aziz, CPA", "Partner, Accounting & Taxation", "+971 55 188 4422", "zahid.aziz@binghannam.com"],
  ["Shakeel Ahmad (UK), CPA, FFA", "Director, UK Operations", "+44 7961 574 246", "shakeel.ahmad@binghannam.com"]
=======
  {
    name: "Abdulla Bin Ghannam",
    role: "Founder & Chief Executive",
    phone: "+971 50 651 6575",
    email: "abinghannam@binghannam.com"
  },
  {
    name: "Sarfraz Khanani, FCA, ACMA",
    role: "Partner, Audit & Assurance",
    phone: "+971 50 888 3590",
    email: "sarfraz.khanani@binghannam.com"
  },
  {
    name: "Muhammad Zahid Aziz, CPA",
    role: "Partner, Accounting & Taxation",
    phone: "+971 55 188 4422",
    email: "zahid.aziz@binghannam.com"
  },
  {
    name: "Shakeel Ahmad (UK), CPA, FFA",
    role: "Director, UK Operations",
    phone: "+44 7961 574 246",
    email: "shakeel.ahmad@binghannam.com"
  }
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
];

export default function ContactPage() {
  return (
<<<<<<< HEAD
    <main className="site-shell page-contact">
=======
    <main className="site-shell">
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
      <SiteHeader />
      <section className="hero compact">
        <div className="container">
          <Reveal>
            <div className="eyebrow">Contact · Confidential consultation</div>
            <h1>Speak to a partner</h1>
            <p>
              Forty-five minutes with a partner. No fee. No obligation. No deck. We listen to your
<<<<<<< HEAD
              structure, your obligations, and your timeline.
            </p>
            <a className="button" href="#consultation">
              Request an ADGM consultation <ArrowRight width={16} height={16} />
=======
              structure, your obligations, and your timeline — and tell you honestly whether a
              right-sized engagement is the appropriate fit for your portfolio.
            </p>
            <a className="button" href="#enquiry">
              Request a confidential consultation <ArrowRight width={16} height={16} />
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
            </a>
          </Reveal>
        </div>
      </section>

<<<<<<< HEAD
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
=======
      <section className="section" id="enquiry">
        <div className="narrow">
          <Reveal className="cta-panel tell-panel">
            <h2>Tell us about your situation</h2>
            <p>A partner will respond within one business hour, in English or Arabic, by your preferred channel.</p>
            <ContactPageForm />
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
          </Reveal>
        </div>
      </section>

<<<<<<< HEAD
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
=======
      <section className="section soft">
        <div className="narrow">
          <Reveal className="find-us-grid">
            <h2 className="find-us-title">Where to find us</h2>
            {offices.map((office) => (
              <div className="office-block" key={office.name}>
                <div className="eyebrow">{office.region}</div>
                <h3>{office.name}</h3>
                {office.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p>
                  <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}>{office.phone}</a> ·{" "}
                  <a href={`mailto:${office.email}`}>{office.email}</a>
                </p>
                <p className="office-hours">{office.hours}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
        <div className="narrow">
          <Reveal>
            <h2>Speak to a partner directly</h2>
            <p className="section-subtitle">
<<<<<<< HEAD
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
=======
              For matters that warrant immediate partner contact, the four most senior members of the
              firm can be reached on the numbers below.
            </p>
          </Reveal>
          <div className="partners-direct">
            {partners.map((partner) => (
              <Reveal className="partner-direct" key={partner.name}>
                <h3>{partner.name}</h3>
                <div className="partner-direct-role">{partner.role}</div>
                <a href={`tel:${partner.phone.replace(/[^+\d]/g, "")}`}>{partner.phone}</a>
                <a href={`mailto:${partner.email}`}>{partner.email}</a>
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
              </Reveal>
            ))}
          </div>
        </div>
      </section>
<<<<<<< HEAD

=======
>>>>>>> 3bf3ce4d6fe214a5f5b88ceac67b29396528dc75
      <SiteFooter />
    </main>
  );
}
