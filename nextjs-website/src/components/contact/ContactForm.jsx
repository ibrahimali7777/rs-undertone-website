"use client";

import { useState } from "react";
import { formAddress } from "@/data/contact";

function Field({ label, wide = false, ...props }) {
  const Tag = wide ? "textarea" : "input";
  return (
    <label className="flex flex-col gap-2 md:min-w-0 md:flex-1">
      <span className="type-small">{label}</span>
      <Tag
        className={`w-full rounded-xl bg-page px-3.5 text-[14px] leading-[1.2] frame transition-[outline-color] duration-200 placeholder:text-muted focus:outline-blue ${wide ? "h-35 resize-none" : "h-12"}`}
        {...props}
      />
    </label>
  );
}

/** The website has no mail server, so the form opens the visitor's own email app with the message filled in. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function send(event) {
    event.preventDefault();
    const { name, email, company, message } = Object.fromEntries(new FormData(event.currentTarget));
    const text = [message, "", name, email, company].filter((line, i) => line || i === 1).join("\n");
    window.location.href = `mailto:${formAddress}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(text)}`;
    setSent(true);
  }

  return (
    <form className="flex flex-col gap-4.5" onSubmit={send}>
      <div className="flex flex-col gap-4 md:flex-row">
        <Field label="Name" name="name" autoComplete="name" placeholder="Maya Arden" required />
        <Field
          label="Work email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="maya@yourcompany.com"
          required
        />
      </div>
      <Field label="Company" name="company" autoComplete="organization" placeholder="Your company" />
      <Field
        wide
        label="Message"
        name="message"
        placeholder="How many people are in your team, and what do you need notes for?"
        required
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          className="h-12 rounded-full bg-coal px-6.5 type-button whitespace-nowrap text-white shadow-[0_14px_28px_-14px_rgba(36,89,201,0.7)]"
        >
          Send message
        </button>
        <p className="type-small text-body" role="status">
          {sent && "Your email app opens with the message."}
        </p>
      </div>
    </form>
  );
}
