"use client";

import { ArrowRight } from "iconoir-react";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/consultations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setStatus("Your consultation request has been received.");
      setSubmitted(true);
      form.reset();
    } else {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setStatus(data?.error ?? "Unable to submit right now.");
    }

    setPending(false);
  }

  if (submitted) {
    return (
      <div className="success-card" role="status" aria-live="polite">
        <h2>
          Thank you.
          <br />
          A partner will be in touch.
        </h2>
        <p>
          We have received your inquiry. A partner from the Bin Ghannam Accountancy, Tax and Audit
          team will respond within one business hour, by your preferred contact method. If your
          matter is urgent and you would prefer to speak immediately, you can call our Dubai office
          directly on +971 4 326 5455.
        </p>
        <p className="caption">The Bin Ghannam Accountancy, Tax and Audit Partner Team</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      <label>
        Full name
        <input name="name" required placeholder="Your Full Name" />
      </label>
      <label>
        Company / Entity
        <input name="company" placeholder="Your Company Name" />
      </label>
      <label>
        Entity Type
        <select name="entityType" defaultValue="">
          <option value="" disabled>Select...</option>
          <option>ADGM entity</option>
          <option>DIFC entity</option>
          <option>Free-zone entity</option>
          <option>Mainland UAE entity</option>
          <option>International parent / group</option>
        </select>
      </label>
      <label>
        Service area
        <select name="service" defaultValue="">
          <option value="" disabled>Select...</option>
          <option>Audit & Assurance</option>
          <option>Corporate Tax</option>
          <option>VAT</option>
          <option>AML Compliance</option>
          <option>Accounting & Outsourced Finance</option>
        </select>
      </label>
      <label>
        Email
        <input type="email" name="email" required placeholder="Your Email" />
      </label>
      <label>
        Phone
        <input name="phone" placeholder="+971" />
      </label>
      <label className="full">
        Brief description
        <textarea
          name="message"
          rows={4}
          placeholder="Briefly describe your situation. A few sentences is enough."
        />
      </label>
      <fieldset className="full contact-options">
        <legend>Preferred contact method</legend>
        {["Email", "Phone", "Whatsapp", "Either"].map((method) => (
          <label key={method}>
            <input type="radio" name="preferredContact" value={method} defaultChecked={method === "Email"} />
            {method}
          </label>
        ))}
      </fieldset>
      <label className="full consent-row">
        <input name="consent" type="checkbox" required defaultChecked />
        <span>
          I consent to be contacted by a partner of Bin Ghannam Accountancy, Tax and Audit
          regarding this inquiry. Information shared in this form is treated as confidential.
        </span>
      </label>
      <div className="form-status">{status}</div>
      <button className="button full" type="submit" disabled={pending}>
        {pending ? "Submitting..." : "Submit — Speak to a partner"} <ArrowRight width={16} height={16} />
      </button>
    </form>
  );
}
