"use client";

import { ArrowRight } from "iconoir-react";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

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
      form.reset();
    } else {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setStatus(data?.error ?? "Unable to submit right now.");
    }

    setPending(false);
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
        Name
        <input name="name" required placeholder="Your name" />
      </label>
      <label>
        Email
        <input type="email" name="email" required placeholder="you@company.com" />
      </label>
      <label>
        Phone
        <input name="phone" placeholder="+971" />
      </label>
      <label>
        Service
        <input name="service" placeholder="Audit, Tax, VAT, AML..." />
      </label>
      <label className="full">
        Message
        <textarea name="message" rows={4} placeholder="Tell us what you need reviewed." />
      </label>
      <div className="form-status">{status}</div>
      <button className="button full" type="submit" disabled={pending}>
        {pending ? "Submitting..." : "Request a confidential consultation"} <ArrowRight width={16} height={16} />
      </button>
    </form>
  );
}
