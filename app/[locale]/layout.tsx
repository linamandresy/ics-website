import type { Metadata, Viewport } from "next";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { getFounder } from "@/content/founder";
import { routing } from "@/i18n/routing";
import { asLocale, htmlLang, localizedPath, ogLocale } from "@/lib/i18n";
import { assetPath } from "@/lib/paths";
import { absoluteUrl, site, siteKeywords } from "@/lib/site";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0D0C",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = asLocale(raw);
  const t = await getTranslations({ locale, namespace: "meta" });
  const founder = getFounder(locale);

  return {
    metadataBase: new URL(`${site.url}/`),
    title: {
      default: t("titleDefault"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    applicationName: t("applicationName"),
    keywords: [...siteKeywords[locale]],
    authors: [{ name: site.legalName }, { name: founder.name, url: founder.linkedin }],
    openGraph: {
      type: "website",
      locale: ogLocale(locale),
      alternateLocale: locale === "fr" ? ["en_CA"] : ["fr_CA"],
      url: absoluteUrl(localizedPath(locale, "/")),
      siteName: "ICS",
      title: t("ogTitle"),
      description: t("description"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: localizedPath(locale, "/"),
      languages: {
        "en-CA": "/en",
        "fr-CA": "/fr",
        en: "/en",
        fr: "/fr",
        "x-default": "/en",
      },
    },
    icons: {
      icon: assetPath("/brand/favicon.svg"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("common");

  return (
    <html lang={htmlLang(locale)}>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} min-h-screen bg-ics-paper font-sans text-ics-ink antialiased`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <JsonLd />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ics-green focus:px-4 focus:py-2 focus:text-white"
          >
            {t("skipToContent")}
          </a>
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
