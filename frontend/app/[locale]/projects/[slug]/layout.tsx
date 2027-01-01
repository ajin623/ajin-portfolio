import type { Metadata } from "next";
import type { ReactNode } from "react";

import { projectContent } from "@/content/project-content";

type ProjectLayoutProps = {
  children: ReactNode;

  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Pick<ProjectLayoutProps, "params">): Promise<Metadata> {
  const { locale, slug } = await params;

  const language = locale === "de" ? "de" : "en";

  const project = projectContent[language].projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {
      title: "Project not found",

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${project.title} | Ajin Babu`;

  const description = project.intro;

  const path = `/${language}/projects/${slug}`;

  const image =
    slug === "processiq"
      ? "/projects/processiq-dashboard.png"
      : slug === "opspilot-delivery-operations-analytics"
        ? "/projects/opspilot-dashboard.png"
        : undefined;

  return {
    title,

    description,

    alternates: {
      canonical: path,

      languages: {
        en: `/en/projects/${slug}`,
        de: `/de/projects/${slug}`,
        "x-default": `/en/projects/${slug}`,
      },
    },

    openGraph: {
      title,

      description,

      url: path,

      siteName: "Ajin Babu Portfolio",

      locale: language === "de" ? "de_DE" : "en_US",

      type: "website",

      images: image
        ? [
            {
              url: image,
              alt: project.title,
            },
          ]
        : undefined,
    },

    twitter: {
      card: image
        ? "summary_large_image"
        : "summary",

      title,

      description,

      images: image ? [image] : undefined,
    },
  };
}

export default function ProjectLayout({
  children,
}: ProjectLayoutProps) {
  return <>{children}</>;
}