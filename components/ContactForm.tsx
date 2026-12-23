"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Field,
  FormSuccess,
  SpamProtection,
  inputClass,
  resetSpamCheck,
  type FormStatus,
} from "./form-parts";

export default function ContactForm() {
  const t = useTranslations("contactPage.form");
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    const data = new FormData(event.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          organisation: data.get("organisation"),
          subject: data.get("subject"),
          message: data.get("message"),
          website: data.get("website"),
          turnstileToken: data.get("cf-turnstile-response"),
        }),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStatus("success");
    } catch {
      resetSpamCheck();
      setStatus("error");
    }
  }

  if (status === "success") {
    return <FormSuccess title={t("successTitle")} body={t("successBody")} />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rounded-3xl bg-mist p-6 ring-1 ring-ink/5 sm:p-10"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-ink">
        {t("title")}
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label={t("name")} htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={200}
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field label={t("email")} htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={inputClass}
          />
        </Field>
        <Field label={t("organisation")} htmlFor="organisation">
          <input
            id="organisation"
            name="organisation"
            type="text"
            maxLength={200}
            autoComplete="organization"
            className={inputClass}
          />
        </Field>
        <Field label={t("subject")} htmlFor="subject">
          <input
            id="subject"
            name="subject"
            type="text"
            required
            maxLength={200}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field label={t("message")} htmlFor="message">
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={5000}
            placeholder={t("messagePlaceholder")}
            className={inputClass}
          />
        </Field>
      </div>

      <SpamProtection />

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-600">
          {t("error")}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-neutral-700 disabled:opacity-60"
      >
        {status === "sending" ? t("sending") : t("submit")}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>

      <p className="mt-4 text-xs leading-relaxed text-ink-soft">{t("privacy")}</p>
    </form>
  );
}
