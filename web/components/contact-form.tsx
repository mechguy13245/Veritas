"use client";

import { useState, type FormEvent } from "react";
import { TOPICS, type Topic } from "@/lib/content";
import { COMPANY } from "@/lib/legal";
import { useTopic } from "./topic";

// Where requests go. Until a form backend exists, the form opens the visitor's
// email app with the request filled in.
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || COMPANY.email;

export function ContactForm() {
  const { topic, setTopic, scope, setScope } = useTopic();
  const [note, setNote] = useState("We reply within one business day. NDA on request.");
  const [error, setError] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    if (!CONTACT_EMAIL) {
      setError(true);
      setNote("Requests open soon. The contact address is not set up yet.");
      return;
    }
    const subject = `${topic} — ${get("company") || get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Company: ${get("company")}`,
      `Need: ${topic}`,
      "",
      get("scope"),
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setError(false);
    setNote("Your email app should open with the request filled in.");
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>
        Your name
        <input id="contact-name" name="name" autoComplete="name" required />
      </label>
      <label>
        Work email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Company or protocol
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        What do you need?
        <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value as Topic)}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="full">
        Repo, docs or a few lines on scope
        <textarea
          name="scope"
          rows={4}
          value={scope}
          onChange={(e) => setScope(e.target.value)}
          placeholder="github.com/you/protocol · 2,400 lines of Solidity · launching 12 Feb"
        />
      </label>
      <button className="btn btn-block full" type="submit">
        Send request
      </button>
      <p className={`form-note full mono${error ? " is-error" : ""}`} role="status" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
