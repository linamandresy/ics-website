"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import {
  getProjectScopes,
  getProjectTypes,
  isProjectScopeId,
  isProjectTypeId,
  projectScopeLabel,
  projectTypeLabel,
} from "@/content/contact";
import { asLocale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { cx } from "@/lib/utils";

type FormStatus = "idle" | "success" | "error";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ics-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full border border-ics-line bg-white px-3 py-3 text-sm text-ics-ink outline-none transition-colors placeholder:text-ics-muted/60 focus:border-ics-green";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Client-side contact form. On GitHub Pages (static export) there is no
 * server-action runtime, so submission opens a prefilled mailto when
 * NEXT_PUBLIC_CONTACT_EMAIL is set; otherwise it points people to LinkedIn.
 * When Resend is configured on a Node host, prefer wiring lib/contact/actions
 * back in behind an API route.
 */
export function ContactForm() {
  const t = useTranslations("form");
  const locale = asLocale(useLocale());
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  const projectTypes = getProjectTypes(locale);
  const projectScopes = getProjectScopes(locale);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "").trim();
    const scope = String(data.get("scope") ?? "").trim();
    const body = String(data.get("message") ?? "").trim();

    startTransition(() => {
      if (!name || !company || !email || !projectType || !scope || !body) {
        setStatus("error");
        setMessage(
          locale === "fr"
            ? "Veuillez remplir tous les champs."
            : "Please complete every field.",
        );
        return;
      }

      if (!isEmail(email)) {
        setStatus("error");
        setMessage(
          locale === "fr"
            ? "Entrez une adresse courriel professionnelle valide."
            : "Enter a valid work email address.",
        );
        return;
      }

      if (!isProjectTypeId(projectType) || !isProjectScopeId(scope)) {
        setStatus("error");
        setMessage(
          locale === "fr"
            ? "Veuillez choisir un type de projet et une envergure valides."
            : "Please choose a valid project type and scope.",
        );
        return;
      }

      const inbox = site.contactEmail;
      if (inbox) {
        const subject = encodeURIComponent(`ICS enquiry — ${company}`);
        const mailBody = encodeURIComponent(
          [
            `Name: ${name}`,
            `Company: ${company}`,
            `Email: ${email}`,
            `Locale: ${locale}`,
            `Project type: ${projectTypeLabel(projectType, "en")} (${projectType})`,
            `Estimated scope: ${projectScopeLabel(scope, "en")} (${scope})`,
            "",
            body,
          ].join("\n"),
        );
        window.location.href = `mailto:${inbox}?subject=${subject}&body=${mailBody}`;
        setStatus("success");
        setMessage(
          locale === "fr"
            ? "Votre client de messagerie devrait s’ouvrir avec le message prérempli."
            : "Your email client should open with a prefilled message.",
        );
        return;
      }

      setStatus("error");
      setMessage(
        locale === "fr"
          ? `Le formulaire n’a pas encore de boîte de réception publique. Écrivez via LinkedIn : ${site.linkedin}`
          : `No public inbox is configured yet. Reach out on LinkedIn: ${site.linkedin}`,
      );
    });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <input type="hidden" name="locale" value={locale} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t("name")}>
          <input
            required
            name="name"
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field label={t("company")}>
          <input
            required
            name="company"
            autoComplete="organization"
            className={inputClass}
          />
        </Field>
      </div>
      <Field label={t("email")}>
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className={inputClass}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t("projectType")}>
          <select required name="projectType" defaultValue="" className={inputClass}>
            <option value="" disabled>
              {t("selectOne")}
            </option>
            {projectTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t("scope")}>
          <select required name="scope" defaultValue="" className={inputClass}>
            <option value="" disabled>
              {t("selectOne")}
            </option>
            {projectScopes.map((scope) => (
              <option key={scope.id} value={scope.id}>
                {scope.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label={t("message")}>
        <textarea
          required
          name="message"
          rows={6}
          className={cx(inputClass, "resize-y")}
          placeholder={t("placeholder")}
        />
      </Field>

      {status !== "idle" ? (
        <p
          role="status"
          className={cx(
            "text-sm",
            status === "success" ? "text-ics-green-deep" : "text-red-700",
          )}
        >
          {message}
        </p>
      ) : null}

      <div>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? t("sending") : t("submit")}
        </Button>
      </div>
    </form>
  );
}
