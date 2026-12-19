"use client";

import { useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { useTopic } from "./topic";

/** Hero form: a repo link starts a free AI scan request in the contact form. */
export function HeroScan() {
  const { setTopic, setScope } = useTopic();
  const [repo, setRepo] = useState("");
  const [error, setError] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = repo.trim();
    if (v.length < 4) {
      setError(true);
      return;
    }
    // Render the prefilled form now, so it is on the page to scroll to and
    // focus, even if it was showing a sent confirmation.
    flushSync(() => {
      setTopic("Free 48-hour AI scan");
      setScope(v);
    });
    setRepo("");
    setError(false);
    const name = document.getElementById("contact-name");
    name?.scrollIntoView({ behavior: "smooth", block: "center" });
    name?.focus({ preventScroll: true });
  }

  return (
    <>
      <form className="h-form" onSubmit={submit} noValidate>
        <label htmlFor="hero-repo" className="sr-only">
          Repository link
        </label>
        <div className={`h-field${error ? " is-error" : ""}`}>
          <input
            id="hero-repo"
            name="repo"
            inputMode="url"
            autoComplete="url"
            placeholder="github.com/you/protocol"
            value={repo}
            aria-invalid={error}
            aria-describedby="hero-repo-note"
            onChange={(e) => {
              setRepo(e.target.value);
              if (error) setError(false);
            }}
          />
          <svg viewBox="0 0 20 20" aria-hidden="true" className="h-badge">
            <circle cx="10" cy="10" r="9.4" fill="#E6F6F0" stroke="#9EDCC7" strokeWidth="0.8" />
            <path
              d="M6.6 10.3l2.3 2.3 4.6-5"
              fill="none"
              stroke="#3DA885"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <button type="submit">Free AI scan</button>
      </form>
      <p id="hero-repo-note" className={`h-note${error ? " is-error" : ""}`} role="status" aria-live="polite">
        {error ? "Paste a repo link or a few words on scope." : "Top issues, triaged by an auditor, in 48 hours. No commitment."}
      </p>
    </>
  );
}
