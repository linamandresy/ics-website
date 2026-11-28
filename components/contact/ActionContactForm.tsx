"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { getProjectScopes, getProjectTypes } from "@/content/contact";
import { asLocale } from "@/lib/i18n";
import { submitContact, type ContactState } from "@/lib/contact/actions";
import { cx } from "@/lib/utils";

const initial: ContactState = { status: "idle", message: "" };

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

/** Node-host contact form: server action → Resend when configured. */
export function ActionContactForm() {
  const t = useTranslations("form");
  const locale = asLocale(useLocale());
  const [state, action, pending] = useActionState(submitContact, initial);
  const projectTypes = getProjectTypes(locale);
  const projectScopes = getProjectScopes(locale);

  return (
    <form action={action} className="grid gap-5">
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

      {state.status !== "idle" ? (
        <p
          role="status"
          className={cx(
            "text-sm",
            state.status === "success" ? "text-ics-green-deep" : "text-red-700",
          )}
        >
          {state.message}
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
