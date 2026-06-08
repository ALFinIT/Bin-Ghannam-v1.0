"use client";

import { ArrowRight } from "iconoir-react";
import { FormEvent, useState } from "react";

const entityTypes = [
  "Family office",
  "Holding company",
  "Special Purpose Vehicle (SPV)",
  "SME / owner-led business",
  "Regulated firm",
  "Other"
];

const serviceAreas = [
  "Audit & Assurance",
  "Corporate Tax",
  "VAT",
  "AML & Compliance",
  "Accounting & Outsourced Finance",
  "Advisory"
];

const contactMethods = ["Email", "Phone", "Whatsapp", "Either"];

export function ContactPageForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const code = (data.get("phoneCode") as string) ?? "";
    const number = (data.get("phoneNumber") as string) ?? "";

    const payload = {
      website: data.get("website"),
      name: data.get("name"),
      company: data.get("company"),
      entityType: data.get("entityType"),
      serviceArea: data.get("serviceArea"),
      email: data.get("email"),
      phone: [code, number].filter(Boolean).join(" ").trim(),
      message: data.get("message"),
      preferredContact: data.get("preferredContact"),
      consent: data.get("consent") === "on"
    };

    const response = await fetch("/api/consultations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setStatus("Your inquiry has been received. A partner will be in touch.");
      form.reset();
    } else {
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      setStatus(body?.error ?? "Unable to submit right now.");
    }

    setPending(false);
  }

  return (
    <form className="tell-form" onSubmit={submit}>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      <div className="tell-row">
        <label htmlFor="name">Full name</label>
        <input id="name" name="name" required placeholder="Your full name" />
      </div>

      <div className="tell-row">
        <label htmlFor="company">Company / Entity</label>
        <input id="company" name="company" placeholder="Your company or entity" />
      </div>

      <div className="tell-row">
        <label htmlFor="entityType">Entity Type</label>
        <select id="entityType" name="entityType" defaultValue="">
          <option value="" disabled>
            Select...
          </option>
          {entityTypes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="tell-row">
        <label htmlFor="serviceArea">Service area</label>
        <select id="serviceArea" name="serviceArea" defaultValue="">
          <option value="" disabled>
            Select...
          </option>
          {serviceAreas.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="tell-row">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" name="email" required placeholder="Your email" />
      </div>

      <div className="tell-row">
        <label htmlFor="phoneNumber">Phone Number</label>
        <div className="tell-phone">
          <input name="phoneCode" defaultValue="+971" aria-label="Country code" />
          <input id="phoneNumber" name="phoneNumber" placeholder="Your phone number" />
        </div>
      </div>

      <div className="tell-row">
        <label htmlFor="message">Brief description</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Briefly describe your situation. A few sentences is enough — we will follow up by email or call to learn more."
        />
      </div>

      <div className="tell-row">
        <span className="tell-label">Preferred contact method</span>
        <div className="tell-radios">
          {contactMethods.map((method, index) => (
            <label key={method} className="tell-radio">
              <input
                type="radio"
                name="preferredContact"
                value={method}
                defaultChecked={index === 0}
              />
              {method}
            </label>
          ))}
        </div>
      </div>

      <label className="tell-consent">
        <input type="checkbox" name="consent" required />
        <span>
          I consent to be contacted by a partner of Bin Ghannam Accountancy, Tax and Audit regarding
          this inquiry. Information shared in this form is treated as confidential.
        </span>
      </label>

      <div className="tell-submit">
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Submitting..." : "Submit — Speak to a partner"}{" "}
          <ArrowRight width={16} height={16} />
        </button>
      </div>

      {status && <div className="form-status tell-status">{status}</div>}

      <p className="tell-footnote">
        Your inquiry is treated as confidential and will be reviewed by a named partner — not by an
        account manager or sales team.
      </p>
    </form>
  );
}
