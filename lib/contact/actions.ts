"use server";

import {
  isProjectScopeId,
  isProjectTypeId,
  projectScopeLabel,
  projectTypeLabel,
} from "@/content/contact";
import { asLocale, type Locale } from "@/lib/i18n";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const formMessages: Record<
  Locale,
  {
    incomplete: string;
    invalidEmail: string;
    invalidChoice: string;
    sendFailed: string;
    success: string;
    devSuccess: string;
    notConnected: string;
  }
> = {
  en: {
    incomplete: "Please complete every field.",
    invalidEmail: "Enter a valid work email address.",
    invalidChoice: "Please choose a valid project type and scope.",
    sendFailed: "We couldn’t send that just now. Please try again shortly.",
    success: "Thank you. We’ll read this and come back to you.",
    devSuccess:
      "Received in development. Connect CONTACT_TO_EMAIL and RESEND_API_KEY to deliver messages.",
    notConnected:
      "The contact form is not connected to an inbox yet. Please try again later.",
  },
  fr: {
    incomplete: "Veuillez remplir tous les champs.",
    invalidEmail: "Entrez une adresse courriel professionnelle valide.",
    invalidChoice: "Veuillez choisir un type de projet et une envergure valides.",
    sendFailed:
      "Nous n’avons pas pu envoyer le message pour le moment. Veuillez réessayer sous peu.",
    success: "Merci. Nous lirons votre message et vous reviendrons.",
    devSuccess:
      "Reçu en développement. Connectez CONTACT_TO_EMAIL et RESEND_API_KEY pour acheminer les messages.",
    notConnected:
      "Le formulaire de contact n’est pas encore branché à une boîte de réception. Veuillez réessayer plus tard.",
  },
};

function read(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const locale = asLocale(read(formData, "locale"));
  const copy = formMessages[locale];
  const name = read(formData, "name");
  const company = read(formData, "company");
  const email = read(formData, "email");
  const projectType = read(formData, "projectType");
  const scope = read(formData, "scope");
  const message = read(formData, "message");

  if (!name || !company || !email || !projectType || !scope || !message) {
    return { status: "error", message: copy.incomplete };
  }

  if (!isEmail(email)) {
    return { status: "error", message: copy.invalidEmail };
  }

  if (!isProjectTypeId(projectType) || !isProjectScopeId(scope)) {
    return { status: "error", message: copy.invalidChoice };
  }

  const payload = {
    name,
    company,
    email,
    projectType,
    scope,
    locale,
    message,
    submittedAt: new Date().toISOString(),
  };

  const to = process.env.CONTACT_TO_EMAIL;
  const resendKey = process.env.RESEND_API_KEY;

  if (to && resendKey) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "ICS Website <noreply@ics.local>",
        to,
        reply_to: email,
        subject: `ICS enquiry — ${company}`,
        text: [
          `Name: ${name}`,
          `Company: ${company}`,
          `Email: ${email}`,
          `Locale: ${locale}`,
          `Project type: ${projectTypeLabel(projectType, "en")} (${projectType})`,
          `Estimated scope: ${projectScopeLabel(scope, "en")} (${scope})`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      return { status: "error", message: copy.sendFailed };
    }

    return { status: "success", message: copy.success };
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[ICS contact form — development]", payload);
    return { status: "success", message: copy.devSuccess };
  }

  return { status: "error", message: copy.notConnected };
}
