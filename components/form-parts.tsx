"use client";

import Script from "next/script";
import { CheckCircle2 } from "lucide-react";

interface TurnstileApi {
  reset: () => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

// Cloudflare's public always-pass test site key; used when no real key is set (dev).
const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "1x00000000000000000000AA";

export type FormStatus = "idle" | "sending" | "success" | "error";

export const inputClass =
  "w-full rounded-xl border-0 bg-white px-4 py-3 text-[15px] text-ink shadow-sm ring-1 ring-ink/10 placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-brand";

interface FieldProps {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}

export function Field({ label, htmlFor, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

/** Honeypot plus the Cloudflare Turnstile check. */
export function SpamProtection() {
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="afterInteractive"
      />
      {/* Honeypot — invisible to humans, tempting for bots */}
      <div className="absolute left-[-9999px] top-auto" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="mt-6">
        {/* The site has no dark mode; without this it follows the visitor's system */}
        <div
          className="cf-turnstile"
          data-sitekey={TURNSTILE_SITE_KEY}
          data-theme="light"
        />
      </div>
    </>
  );
}

/** A Turnstile token works once, so a retry needs a fresh one. */
export function resetSpamCheck() {
  window.turnstile?.reset();
}

interface FormSuccessProps {
  title: string;
  body: string;
}

export function FormSuccess({ title, body }: FormSuccessProps) {
  return (
    <div role="status" className="rounded-3xl bg-mist p-10 text-center ring-1 ring-ink/5">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-tint">
        <CheckCircle2 className="h-6 w-6 text-brand" />
      </span>
      <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink-soft">
        {body}
      </p>
    </div>
  );
}
