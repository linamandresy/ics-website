"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { ButtonLink } from "@/components/ui/Button";
import { Link, usePathname } from "@/i18n/navigation";
import { navLinks } from "@/lib/site";
import { cx } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onDarkHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const dark = open || (onDarkHero && !scrolled);

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        dark ? "bg-transparent" : "border-b border-ics-black/8 bg-ics-paper/92 backdrop-blur-md",
      )}
    >
      <nav
        className="relative z-50 mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label={t("primary")}
      >
        <Link href="/" className="relative z-10" aria-label={t("homeAria")}>
          <Logo tone={dark ? "dark" : "light"} className="h-14 w-auto" />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "text-sm tracking-wide transition-colors",
                    dark
                      ? active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : active
                        ? "text-ics-black"
                        : "text-ics-muted hover:text-ics-black",
                  )}
                >
                  {t(link.key)}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitch tone={dark ? "dark" : "light"} />
          <ButtonLink href="/contact" size="sm">
            {t("startConversation")}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitch tone={dark ? "dark" : "light"} />
          <button
            type="button"
            className={cx(
              "relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5",
              dark ? "text-white" : "text-ics-black",
            )}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? t("closeMenu") : t("openMenu")}</span>
            <span
              className={cx(
                "block h-px w-5 bg-current transition-transform",
                open && "translate-y-[4px] rotate-45",
              )}
            />
            <span
              className={cx(
                "block h-px w-5 bg-current transition-opacity",
                open && "opacity-0",
              )}
            />
            <span
              className={cx(
                "block h-px w-5 bg-current transition-transform",
                open && "-translate-y-[4px] -rotate-45",
              )}
            />
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        className={cx(
          "fixed inset-0 z-40 bg-ics-black px-5 pt-24 transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block py-3 font-display text-3xl text-ics-paper"
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/contact" size="lg">
            {t("startConversation")}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
