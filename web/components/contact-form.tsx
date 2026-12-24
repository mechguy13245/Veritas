"use client";

import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { APP_URL } from "@/lib/app-plans";
import { TOPICS, type Topic } from "@/lib/content";
import { COMPANY } from "@/lib/legal";
import { useTopic } from "./topic";

// Requests are saved by the SealByte app. It accepts cross-origin requests only
// from the public site, so local tests point NEXT_PUBLIC_SEALBYTE_APP_URL at a mock.
const REQUEST_URL = `${(process.env.NEXT_PUBLIC_SEALBYTE_APP_URL || APP_URL).replace(/\/+$/, "")}/api/work`;
// If sending fails, the visitor can still send the same request by email.
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || COMPANY.email;
const TIMEOUT_MS = 15_000;

/** Field limits enforced by the app. */
const LIMITS = { name: 100, organization: 120, topic: 80, note: 2000 } as const;

const NOTE = "We reply within one business day. NDA on request.";
const FAILED = "We couldn't send your request.";

type AccessRequest = { email: string; name: string; organization: string; topic: string; note: string };

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; email: string }
  | { kind: "failed"; message: string; mailto: string };

const clip = (value: string, max: number) => value.trim().slice(0, max).trim();

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;

/** Focuses the confirmation when it replaces the form. */
const focusOnMount = (el: HTMLElement | null) => el?.focus();

/** The prefilled email the form used to open, offered when sending fails. */
function mailtoFor(r: AccessRequest) {
  if (!CONTACT_EMAIL) return "";
  const subject = `${r.topic} — ${r.organization || r.name}`;
  const body = [
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `Company: ${r.organization}`,
    `Need: ${r.topic}`,
    "",
    r.note,
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Posts the request to the app. On failure, returns the server's message, if any. */
async function sendRequest(r: AccessRequest): Promise<{ ok: true } | { ok: false; message: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(REQUEST_URL, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "requestAccess", source: "website", ...r }),
      signal: controller.signal,
    });
    const data: unknown = await res.json().catch(() => null);
    if (res.status === 200 && isObject(data) && data.requested === true) return { ok: true };
    const message = isObject(data) && typeof data.error === "string" ? data.error.trim().slice(0, 300) : "";
    return { ok: false, message };
  } catch {
    // Offline, blocked by CORS, or timed out.
    return { ok: false, message: "" };
  } finally {
    clearTimeout(timer);
  }
}

export function ContactForm() {
  const { topic, setTopic, scope, setScope } = useTopic();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const button = useRef<HTMLButtonElement>(null);
  // Contact details from the last request, kept for the next one.
  const [details, setDetails] = useState({ name: "", email: "", company: "" });

  // The hero and topic links prefill this form through shared state. A prefill
  // that arrives after a request was sent brings the form back.
  const [prefill, setPrefill] = useState({ topic, scope });
  if (prefill.topic !== topic || prefill.scope !== scope) {
    setPrefill({ topic, scope });
    if (status.kind === "sent") setStatus({ kind: "idle" });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const form = e.currentTarget;
    // Trim first, so a name of only spaces fails the native `required` check.
    for (const key of ["name", "email", "company"]) {
      const input = form.elements.namedItem(key);
      if (input instanceof HTMLInputElement) input.value = input.value.trim();
    }
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "");
    const request: AccessRequest = {
      email: get("email").trim(),
      name: clip(get("name"), LIMITS.name),
      organization: clip(get("company"), LIMITS.organization),
      topic: clip(get("topic"), LIMITS.topic),
      note: clip(get("scope"), LIMITS.note),
    };

    setStatus({ kind: "sending" });
    const result = await sendRequest(request);
    if (result.ok) {
      setDetails({ name: request.name, email: request.email, company: request.organization });
      setScope("");
      setPrefill((p) => ({ ...p, scope: "" }));
      window.dispatchEvent(new CustomEvent("helion:analytics", { detail: { event: "audit inquiry submitted" } }));
      setStatus({ kind: "sent", email: request.email });
    } else {
      flushSync(() => setStatus({ kind: "failed", message: result.message || FAILED, mailto: mailtoFor(request) }));
      // Disabling the focused button drops focus to the page; give it back.
      if (!document.activeElement || document.activeElement === document.body) {
        button.current?.focus({ preventScroll: true });
      }
    }
  }

  function sendAnother() {
    flushSync(() => setStatus({ kind: "idle" }));
    document.getElementById("contact-name")?.focus();
  }

  const sending = status.kind === "sending";
  const failed = status.kind === "failed" ? status : null;
  const announcement =
    status.kind === "sending"
      ? "Sending your request…"
      : status.kind === "sent"
        ? `Request received. We'll reply to ${status.email} within one business day.`
        : failed
          ? `${failed.message}${failed.mailto ? " You can email us instead." : ""}`
          : "";

  return (
    <>
      {status.kind === "sent" ? (
        <div className="form-done" ref={focusOnMount} tabIndex={-1}>
          <h3>Request received.</h3>
          <p>
            We&apos;ll reply to <strong>{status.email}</strong> within one business day.
          </p>
          <button type="button" className="text-link" onClick={sendAnother}>
            Send another request
          </button>
        </div>
      ) : (
        <form className="form" onSubmit={submit} noValidate>
          <label>
            Your name
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              maxLength={LIMITS.name}
              defaultValue={details.name}
              required
            />
          </label>
          <label>
            Work email
            <input name="email" type="email" autoComplete="email" defaultValue={details.email} required />
          </label>
          <label>
            Company or protocol
            <input
              name="company"
              autoComplete="organization"
              maxLength={LIMITS.organization}
              defaultValue={details.company}
            />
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
              maxLength={LIMITS.note}
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              placeholder="github.com/you/protocol · 2,400 lines of Solidity · launching 12 Feb"
            />
          </label>
          <button ref={button} className="btn btn-block full" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send request"}
          </button>
          <p className={`form-note full mono${failed ? " is-error" : ""}`}>
            {failed ? (
              <>
                {failed.message}
                {failed.mailto && (
                  <>
                    {" "}
                    <a href={failed.mailto}>Email us instead</a>
                  </>
                )}
              </>
            ) : (
              NOTE
            )}
          </p>
        </form>
      )}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </>
  );
}
