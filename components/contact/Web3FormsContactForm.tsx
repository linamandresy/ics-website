"use client";

import { useState } from "react";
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

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Public Web3Forms access key for this site (safe for client bundles).
 * Override with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY for forks or key rotation.
 */
const DEFAULT_WEB3FORMS_ACCESS_KEY =
  "74c7eead-d460-46eb-8049-2f1c98b6cc0e";

function resolveAccessKey() {
  return (
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
    DEFAULT_WEB3FORMS_ACCESS_KEY
  );
}

/**
 * Client-side contact form via Web3Forms.
 * Works on Node hosting and static GitHub Pages export (no server actions).
 */
export function Web3FormsContactForm() {
  const t = useTranslations("form");
  const locale = asLocale(useLocale());
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const projectTypes = getProjectTypes(locale);
  const projectScopes = getProjectScopes(locale);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "").trim();
    const scope = String(data.get("scope") ?? "").trim();
    const body = String(data.get("message") ?? "").trim();

    if (!name || !company || !email || !projectType || !scope || !body) {
      setStatus("error");
      setMessage(t("incomplete"));
      return;
    }

    if (!isEmail(email)) {
      setStatus("error");
      setMessage(t("invalidEmail"));
      return;
    }

    if (!isProjectTypeId(projectType) || !isProjectScopeId(scope)) {
      setStatus("error");
      setMessage(t("invalidChoice"));
      return;
    }

    const accessKey = resolveAccessKey();
    if (!accessKey) {
      setStatus("error");
      setMessage(t("notConnected"));
      return;
    }

    setPending(true);
    setStatus("idle");
    setMessage("");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `ICS enquiry — ${company}`,
          from_name: "ICS Website",
          botcheck: "",
          name,
          email,
          company,
          locale,
          project_type: `${projectTypeLabel(projectType, "en")} (${projectType})`,
          estimated_scope: `${projectScopeLabel(scope, "en")} (${scope})`,
          message: body,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (!response.ok || !result?.success) {
        setStatus("error");
        setMessage(t("sendFailed"));
        return;
      }

      setStatus("success");
      setMessage(t("success"));
      form.reset();
    } catch {
      setStatus("error");
      setMessage(t("sendFailed"));
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <input type="hidden" name="locale" value={locale} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t("name")}>
          <input required name="name" autoComplete="name" className={inputClass} />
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
            {projectScopes.map((scopeOption) => (
              <option key={scopeOption.id} value={scopeOption.id}>
                {scopeOption.label}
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
