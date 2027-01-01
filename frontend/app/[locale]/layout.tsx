import type { ReactNode } from "react";

import { notFound } from "next/navigation";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import AIAssistant from "@/components/assistant/ai-assistant";

import { getDictionary } from "@/lib/dictionary";

const locales = ["en", "de"] as const;

export function generateStaticParams() {
  return locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;

  params: Promise<{
    locale: string;
  }>;
}) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "de") {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
    >
      <body>

        {/* Keyboard accessibility */}

        <a
          href="#main-content"
          className="
            sr-only
            focus:not-sr-only
            focus:fixed
            focus:left-4
            focus:top-4
            focus:z-[200]
            focus:rounded-lg
            focus:bg-[var(--foreground)]
            focus:px-5
            focus:py-3
            focus:text-black
          "
        >
          {locale === "de"
            ? "Zum Hauptinhalt springen"
            : "Skip to main content"}
        </a>


        <Navbar
          locale={locale}
          dictionary={dictionary}
        />


        <main
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>


        <Footer
          locale={locale}
          dictionary={dictionary}
        />


        <AIAssistant locale={locale} />

      </body>
    </html>
  );
}