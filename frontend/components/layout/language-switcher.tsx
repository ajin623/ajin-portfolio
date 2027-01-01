"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  locale: string;
};

export default function LanguageSwitcher({
  locale,
}: Props) {
  const pathname = usePathname();

  const languages = [
    {
      code: "en",
      short: "EN",
      label: "English",
    },
    {
      code: "de",
      short: "DE",
      label: "Deutsch",
    },
  ] as const;

  function alternatePath(targetLocale: "en" | "de") {
    const segments = pathname.split("/");

    segments[1] = targetLocale;

    return segments.join("/") || `/${targetLocale}`;
  }

  return (
    <div
      role="group"
      aria-label={
        locale === "de"
          ? "Sprache auswählen"
          : "Select language"
      }
      className="flex items-center gap-2"
    >
      {languages.map((language) => {
        const isActive = locale === language.code;

        return (
          <Link
            key={language.code}
            href={alternatePath(language.code)}
            hrefLang={language.code}
            lang={language.code}
            aria-label={language.label}
            aria-current={isActive ? "page" : undefined}
            className={`
              inline-flex
              min-h-11
              items-center
              justify-center
              rounded-full
              border
              px-3
              text-sm
              transition-colors
              focus-visible:outline-2
              focus-visible:outline-[var(--accent)]
              ${
                isActive
                  ? "border-[var(--accent)] bg-white/[0.05] text-[var(--foreground)]"
                  : "border-white/10 text-[var(--muted)] hover:text-[var(--foreground)]"
              }
            `}
          >
            <span className="md:hidden">
              {language.short}
            </span>

            <span className="hidden md:inline">
              {language.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}