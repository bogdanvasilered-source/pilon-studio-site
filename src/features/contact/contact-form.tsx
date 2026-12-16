"use client";

import Link from "next/link";
import Script from "next/script";
import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useActionState, useCallback, useEffect, useRef, type ReactNode } from "react";
import { submitContact } from "./actions";
import type { contactForm } from "@/content/ro/ui";
import { limits, type ContactField, type ContactState } from "@/lib/contact-options";
import type { Locale } from "@/lib/i18n";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id?: string) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const initialState: ContactState = { status: "idle" };

// Used by the Romanian and the English contact page. The page passes the labels and the service
// names in its language; `locale` goes to the server in a hidden field so the validation and
// delivery messages come back in the same language.
export function ContactForm({
  locale,
  copy,
  serviceOptions,
  privacyHref,
}: {
  locale: Locale;
  copy: typeof contactForm;
  serviceOptions: { value: string; label: string }[];
  privacyHref: string;
}) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const loadedAt = useRef("");
  const statusRef = useRef<HTMLDivElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const turnstileEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  // Read on the client so the form itself stays fully prerendered (and works without JS).
  // Links from service pages preselect the service: /contact?serviciu=<slug> (also on /en/contact).
  useEffect(() => {
    // When the form appeared: the server rejects submissions without it (minimum fill time).
    loadedAt.current = String(Date.now());
    if (startedAtRef.current) startedAtRef.current.value = loadedAt.current;
    const requested = new URLSearchParams(window.location.search).get("serviciu");
    const select = serviceRef.current;
    if (requested && select && !select.value && Array.from(select.options).some((o) => o.value === requested)) {
      select.value = requested;
    }
  }, []);

  const renderTurnstile = useCallback(() => {
    if (!SITE_KEY || !window.turnstile || !turnstileEl.current || widgetId.current) return;
    widgetId.current = window.turnstile.render(turnstileEl.current, {
      sitekey: SITE_KEY,
      theme: "dark",
      language: locale,
      appearance: "interaction-only",
    });
  }, [locale]);

  useEffect(() => {
    renderTurnstile();
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [renderTurnstile]);

  // A Turnstile token is single-use: reset it after every answer from the server,
  // and move focus to the result so keyboard and screen-reader users hear it.
  // React resets the form after each submission; a <select> does not return to its new
  // defaultValue on reset, so restore the chosen service from what the server echoed back.
  // The reset also empties `startedAt`: put the load time back, or the next try would be dropped.
  useEffect(() => {
    if (state.status === "idle") return;
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
    if (serviceRef.current && state.values?.service) serviceRef.current.value = state.values.service;
    if (startedAtRef.current) startedAtRef.current.value = loadedAt.current;
    statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[var(--radius-frame)] bg-surface p-8 ring-1 ring-line outline-none">
        <CircleCheck aria-hidden className="size-7 text-[#30d158]" />
        <h2 className="mt-4 text-title font-semibold">{copy.successTitle}</h2>
        <p className="mt-3 max-w-[48ch] text-ink-2">{copy.successBody}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6" aria-describedby="form-status">
      {SITE_KEY && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderTurnstile} />
      )}

      <div
        id="form-status"
        ref={statusRef}
        tabIndex={-1}
        role={state.status === "error" || state.status === "invalid" ? "alert" : undefined}
        className="outline-none"
      >
        {(state.status === "error" || state.status === "invalid") && (
          <p className="flex items-start gap-2.5 rounded-2xl bg-surface px-4 py-3.5 text-small ring-1 ring-line">
            <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-[#ff9230]" />
            {state.message}
          </p>
        )}
      </div>

      <input type="hidden" name="locale" value={locale} />

      <Field id="name" label={copy.name} error={err.name}>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={limits.name} defaultValue={v.name} {...invalid("name", err)} className={inputClass} />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="email" label={copy.email} error={err.email}>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required maxLength={limits.email} defaultValue={v.email} {...invalid("email", err)} className={inputClass} />
        </Field>
        <Field id="phone" label={copy.phone} hint={copy.optional} error={err.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={limits.phone} defaultValue={v.phone} {...invalid("phone", err)} className={inputClass} />
        </Field>
      </div>

      <Field id="service" label={copy.service} error={err.service}>
        <div className="relative">
          <select ref={serviceRef} id="service" name="service" required defaultValue={v.service ?? ""} {...invalid("service", err)} className={`${inputClass} appearance-none pr-11`}>
            <option value="" disabled>
              {copy.chooseService}
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-ink-2" />
        </div>
      </Field>

      <Field id="message" label={copy.message} hint={copy.messageHint} error={err.message}>
        <textarea id="message" name="message" required rows={6} maxLength={limits.message} defaultValue={v.message} {...invalid("message", err)} className={`${inputClass} min-h-44 resize-y py-3.5 leading-relaxed`} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, filled in only by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />

      <div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 text-small text-ink-2">
          <input
            type="checkbox"
            name="consent"
            required
            defaultChecked={v.consent === "on"}
            {...invalid("consent", err)}
            className="field-check mt-0.5"
          />
          <span>
            {copy.consentBefore}{" "}
            <Link href={privacyHref} className="link-quiet text-accent hover:text-[#5cb8ff]">
              {copy.consentLink}
            </Link>
            .
          </span>
        </label>
        {err.consent && <FieldError id="consent-error" message={err.consent} />}
      </div>

      {SITE_KEY && <div ref={turnstileEl} className="min-h-0" />}

      {/* Without JavaScript the anti-spam checks cannot run and the server drops the message. */}
      <noscript>
        <p className="flex items-start gap-2 text-small text-ink-2">
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-[#ff9230]" />
          {copy.noScript}
        </p>
      </noscript>

      <div>
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className="btn btn-primary px-7 disabled:cursor-progress disabled:opacity-70 max-sm:w-full"
        >
          {pending && <LoaderCircle aria-hidden className="size-4 shrink-0 animate-spin motion-reduce:animate-none" />}
          {pending ? copy.sending : copy.send}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "w-full min-h-13 rounded-2xl bg-surface px-4 text-body text-ink ring-1 ring-line placeholder:text-ink-3 transition-[box-shadow,background-color] duration-150 hover:ring-line-strong focus:outline-none focus-visible:bg-surface-2 focus-visible:ring-2 focus-visible:ring-accent aria-[invalid=true]:ring-[#ff9230]";

function invalid(field: ContactField, errors: Partial<Record<ContactField, string>>) {
  return errors[field] ? { "aria-invalid": true as const, "aria-describedby": `${field}-error` } : {};
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2.5 block text-small font-medium">
        {label}
        {hint && <span className="font-normal text-ink-3"> · {hint}</span>}
      </label>
      {children}
      {error && <FieldError id={`${id}-error`} message={error} />}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-small text-ink-2">
      <CircleAlert aria-hidden className="size-4 shrink-0 text-[#ff9230]" />
      {message}
    </p>
  );
}
