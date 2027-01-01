import type { MetadataRoute } from "next";

import { projectContent } from "@/content/project-content";

const baseUrl =
  "https://initial-portfolio-gamma.vercel.app";

const locales = ["en", "de"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => [
    {
      url: `${baseUrl}/${locale}`,

      alternates: {
        languages: {
          en: `${baseUrl}/en`,
          de: `${baseUrl}/de`,
        },
      },
    },

    ...projectContent[locale].projects.map((project) => ({
      url: `${baseUrl}/${locale}/projects/${project.slug}`,

      alternates: {
        languages: {
          en: `${baseUrl}/en/projects/${project.slug}`,
          de: `${baseUrl}/de/projects/${project.slug}`,
        },
      },
    })),
  ]);
}