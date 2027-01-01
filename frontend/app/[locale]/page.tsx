import type { Metadata } from "next";

import Hero from "@/components/home/hero";
import WorkSection from "@/components/home/work-section";
import LearningSignalsSection from "@/components/home/learning-signals-section";
import AboutSection from "@/components/about/about-section";
import ContactSection from "@/components/contact/contact-section";

import { getDictionary } from "@/lib/dictionary";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  const isGerman = locale === "de";

  const language = isGerman ? "de" : "en";

  const title = isGerman
    ? "Ajin Babu | KI, Business Analytics & Digitale Transformation"
    : "Ajin Babu | AI Business Solutions, Analytics & Digital Transformation";

  const description = isGerman
    ? "Entdecke meine Projekte in Business Analytics, Process Mining, angewandter KI und digitaler Transformation. Masterstudent in Berlin."
    : "Explore my projects in business analytics, process mining, applied AI and digital transformation. MSc Artificial Intelligence in Business student based in Berlin.";

  return {
    title,

    description,

    alternates: {
      canonical: `/${language}`,

      languages: {
        en: "/en",
        de: "/de",
        "x-default": "/en",
      },
    },

    openGraph: {
      title,

      description,

      url: `/${language}`,

      siteName: "Ajin Babu Portfolio",

      locale: isGerman ? "de_DE" : "en_US",

      alternateLocale: isGerman
        ? ["en_US"]
        : ["de_DE"],

      type: "website",
    },

    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function HomePage({
  params,
}: PageProps) {
  const { locale } = await params;

  const dictionary = getDictionary(locale);

  return (
    <>
      <Hero
        locale={locale}
        content={dictionary.hero}
      />

      <WorkSection
        locale={locale}
        content={dictionary.work}
      />

      <AboutSection locale={locale} />

      <LearningSignalsSection locale={locale} />

      <ContactSection locale={locale} />
    </>
  );
}