import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projectContent } from "@/content/project-content";

const locales = ["en", "de"] as const;

const technologies: Record<string, string[]> = {
  processiq: [
    "Python",
    "pandas",
    "PM4Py",
    "SciPy",
    "SQL",
    "Power BI",
    "DAX",
  ],

  "opspilot-delivery-operations-analytics": [
    "Python",
    "PostgreSQL",
    "SQL",
    "Power BI",
    "DAX",
    "FastAPI",
    "Docker",
    "GitHub Actions",
  ],

  "trace-ai": [
    "AI Governance",
    "Risk Assessment",
    "Decision Rules",
    "AI Security",
  ],

  "operations-intelligence-dashboard": [
    "Odoo",
    "Power BI",
    "Excel",
    "ERP Analytics",
  ],

  "football-performance-fan-intelligence": [
    "Python",
    "Power BI",
    "NLP",
    "Prompt Engineering",
    "RAG",
  ],

  "ai-portfolio-platform": [
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "FastAPI",
    "Vercel",
    "Render",
    "GitHub",
  ],
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projectContent[locale].projects.map((project) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}) {
  const { locale, slug } = await params;

  if (locale !== "en" && locale !== "de") {
    notFound();
  }

  const isGerman = locale === "de";

  const content = projectContent[locale];

  const project = content.projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const projectTechnologies = technologies[slug] ?? [];

  const projectIndex = content.projects.findIndex(
    (item) => item.slug === slug
  );

  const nextProject = content.projects[projectIndex + 1];

  const isProcessIQ = slug === "processiq";

  const isOpsPilot =
    slug === "opspilot-delivery-operations-analytics";

  const dashboard = isProcessIQ
    ? "/projects/processiq-dashboard.png"
    : isOpsPilot
      ? "/projects/opspilot-dashboard.png"
      : null;

  const repository = isProcessIQ
    ? "https://github.com/ajin623/processiq"
    : isOpsPilot
      ? "https://github.com/ajin623/ops-pilot"
      : null;

  const report = isProcessIQ
    ? "https://github.com/ajin623/processiq/blob/main/reports/dashboard/ProcessIQ_Dashboard.pdf"
    : isOpsPilot
      ? "https://github.com/ajin623/ops-pilot/blob/main/reports/delivery-incident-2018-02.md"
      : null;

  const metrics = isProcessIQ
    ? [
        {
          value: isGerman ? "1,60 Mio." : "1.60M",
          label: isGerman
            ? "Analysierte Ereignisse"
            : "Events analysed",
        },
        {
          value: isGerman ? "251.734" : "251,734",
          label: isGerman
            ? "Bestellpositionen"
            : "Purchase order items",
        },
        {
          value: "92",
          label: isGerman
            ? "Bestandene automatisierte Tests"
            : "Automated tests passed",
        },
      ]
    : isOpsPilot
      ? [
          {
            value: isGerman ? "99.441" : "99,441",
            label: isGerman
              ? "Analysierte Bestellungen"
              : "Orders analysed",
          },
          {
            value: isGerman ? "84,01 %" : "84.01%",
            label: isGerman
              ? "Pünktliche Lieferquote"
              : "On-time delivery rate",
          },
          {
            value: isGerman ? "−9,43" : "−9.43",
            label: isGerman
              ? "Prozentpunkte Rückgang"
              : "Percentage point decline",
          },
        ]
      : [];

  return (
    <article className="min-h-screen py-14 md:py-20">

      <div className="container-shell max-w-5xl">

        {/* Back navigation */}

        <Link
          href={`/${locale}#work`}
          className="secondary-button"
        >
          <span aria-hidden="true">←</span>

          <span>
            {content.labels.backToWork}
          </span>
        </Link>

        {/* Project introduction */}

        <header className="mb-12 mt-10 md:mt-16">

          <p className="eyebrow">
            {content.labels.caseStudy}
          </p>

          <h1
            className="
              mt-5
              max-w-4xl
              text-[clamp(2.5rem,5vw,4.5rem)]
              leading-[1.08]
              tracking-[-0.025em]
              text-[var(--foreground)]
            "
          >
            {project.title}
          </h1>

          <p
            className="
              mt-6
              max-w-3xl
              text-lg
              leading-relaxed
              text-[var(--muted)]
              md:text-xl
            "
          >
            {project.intro}
          </p>

        </header>

        {/* Project evidence */}

        {metrics.length > 0 && (
          <section
            aria-label={
              isGerman
                ? "Projektkennzahlen"
                : "Project evidence"
            }
            className="
              mb-12
              grid
              gap-6
              border-y
              border-white/10
              py-8
              sm:grid-cols-3
            "
          >
            {metrics.map((metric) => (
              <div key={metric.label}>

                <p className="text-4xl text-[var(--accent)]">
                  {metric.value}
                </p>

                <p className="mt-3 text-sm text-[var(--muted)]">
                  {metric.label}
                </p>

              </div>
            ))}
          </section>
        )}

        {/* Original dashboard */}

        {dashboard && (
          <section className="mb-16">

            <h2 className="mb-5 text-3xl tracking-[-0.02em]">
              {isGerman
                ? "Die Analyse im Detail"
                : "A closer look at the analysis"}
            </h2>

            <figure className="surface-card overflow-hidden p-4 md:p-6">

              <a
                href={dashboard}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  isGerman
                    ? "Dashboard in Originalgröße öffnen"
                    : "Open dashboard at full size"
                }
                className="block rounded-xl"
              >
                <div
                  className="
                    relative
                    aspect-video
                    overflow-hidden
                    rounded-xl
                    bg-black
                  "
                >
                  <Image
                    src={dashboard}
                    alt={
                      isGerman
                        ? `${project.title} – Originales Power-BI-Dashboard`
                        : `${project.title} – Original Power BI dashboard`
                    }
                    fill
                    sizes="(max-width: 768px) 100vw, 1000px"
                    className="object-contain"
                  />
                </div>
              </a>

              <figcaption className="mt-4 text-sm text-[var(--muted)]">
                {isGerman
                  ? "Originales Projektdashboard. Klicken, um das Bild in Originalgröße zu öffnen."
                  : "Original project dashboard. Click the image to explore it at full size."}
              </figcaption>

              <div className="mt-6 flex flex-wrap gap-4">

                {report && (
                  <a
                    href={report}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-button"
                  >
                    {isGerman
                      ? "Vollständigen Bericht ansehen"
                      : "Explore the full report"}

                    <span aria-hidden="true">↗</span>
                  </a>
                )}

                {repository && (
                  <a
                    href={repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-button"
                  >
                    GitHub

                    <span aria-hidden="true">↗</span>
                  </a>
                )}

              </div>

            </figure>

          </section>
        )}

        {/* Business challenge and contribution */}

        <div className="mb-16 grid gap-10 md:grid-cols-2">

          <section>

            <h2 className="mb-4 text-3xl tracking-[-0.02em]">
              {content.labels.context}
            </h2>

            <p className="text-base leading-loose text-[var(--muted)]">
              {project.context}
            </p>

          </section>

          <section>

            <h2 className="mb-4 text-3xl tracking-[-0.02em]">
              {content.labels.role}
            </h2>

            <p className="text-base leading-loose text-[var(--muted)]">
              {project.role}
            </p>

          </section>

        </div>

        {/* Technologies and methods */}

        {projectTechnologies.length > 0 && (
          <section className="mb-16">

            <h2 className="mb-5 text-3xl tracking-[-0.02em]">
              {isGerman
                ? "Technologien und Methoden"
                : "Technologies and methods"}
            </h2>

            <ul className="flex flex-wrap gap-3">

              {projectTechnologies.map((technology) => (
                <li
                  key={technology}
                  className="
                    rounded-full
                    border
                    border-white/10
                    bg-white/[0.025]
                    px-4
                    py-2
                    text-sm
                    text-[var(--foreground)]
                  "
                >
                  {technology}
                </li>
              ))}

            </ul>

          </section>
        )}

        {/* Investigation findings */}

        <section className="mb-16">

          <h2 className="mb-7 text-3xl tracking-[-0.02em]">
            {isGerman
              ? "Was die Untersuchung gezeigt hat"
              : "What the investigation revealed"}
          </h2>

          <div className="grid gap-4">

            {project.story.map((finding) => (
              <div
                key={finding}
                className="
                  surface-card
                  border-l-2
                  border-l-[var(--accent)]
                  p-6
                "
              >
                <p className="text-base leading-relaxed text-[var(--foreground)]">
                  {finding}
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* ProcessIQ: business implication */}

        {isProcessIQ && (
          <section className="surface-card mb-16 p-7 md:p-9">

            <p className="eyebrow">
              {isGerman
                ? "Eine wichtige Erkenntnis"
                : "A finding worth investigating"}
            </p>

            <h2 className="mt-5 text-3xl leading-tight">
              {isGerman
                ? "35,96 Tage längere beobachtete Prozessdauer"
                : "35.96 days longer observed process duration"}
            </h2>

            <p className="mt-5 leading-loose text-[var(--muted)]">
              {isGerman
                ? "Innerhalb der untersuchten, zeitlich auswertbaren Teilgruppe zeigten Fälle mit einer Zahlungssperre eine um 35,96 Tage höhere mediane Prozessdauer als Fälle ohne diesen Marker."
                : "Within the selected duration-eligible cohort, cases with a payment-block marker had a median observed process duration 35.96 days higher than cases without that marker."}
            </p>

            <p className="mt-5 leading-relaxed text-[var(--accent)]">
              {isGerman
                ? "Der nächste Schritt wäre, die Gründe für Zahlungssperren und deren Freigabezeiten zu untersuchen, ohne notwendige Finanzkontrollen zu schwächen."
                : "The next step would be to investigate payment-block reasons and release intervals without weakening valid financial controls."}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
              {isGerman
                ? "Beobachteter statistischer Zusammenhang, kein Nachweis einer Ursache oder realisierter Einsparungen."
                : "An observed association, not proof of causation or realised savings."}
            </p>

          </section>
        )}

        {/* OpsPilot: business implication */}

        {isOpsPilot && (
          <section className="surface-card mb-16 p-7 md:p-9">

            <p className="eyebrow">
              {isGerman
                ? "Eine wichtige Erkenntnis"
                : "A finding worth investigating"}
            </p>

            <h2 className="mt-5 text-3xl leading-tight">
              {isGerman
                ? "Die Verzögerung entstand vor allem nach der Übergabe"
                : "The deterioration was concentrated after carrier handoff"}
            </h2>

            <p className="mt-5 leading-loose text-[var(--muted)]">
              {isGerman
                ? "Zwischen Januar und Februar 2018 stieg die durchschnittliche Zeit von der Übergabe an den Transportdienstleister bis zur Zustellung um 2,91 Tage. Die Bearbeitungszeit der Verkäufer blieb nahezu unverändert."
                : "Between January and February 2018, average carrier-to-customer time increased by 2.91 days, while average seller handling time remained nearly unchanged."}
            </p>

            <p className="mt-5 leading-relaxed text-[var(--accent)]">
              {isGerman
                ? "Die Analyse empfiehlt eine gezielte Untersuchung der betroffenen Regionen, Transportwege und Lieferzeitversprechen."
                : "The findings support a targeted investigation of affected regions, delivery routes and customer delivery promises."}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
              {isGerman
                ? "Historische Beobachtungsdaten ohne eindeutige Zuordnung zu einzelnen Transportdienstleistern."
                : "Historical observational data without carrier-specific attribution."}
            </p>

          </section>
        )}

        {/* Reflection */}

        <section className="mb-16 max-w-3xl">

          <h2 className="mb-5 text-3xl tracking-[-0.02em]">
            {content.labels.reflection}
          </h2>

          <p className="text-lg leading-relaxed text-[var(--muted)]">
            {project.reflection}
          </p>

        </section>

        {/* Next project navigation */}

        <div
          className="
            flex flex-col
            gap-6
            border-t
            border-white/10
            pt-8
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          <Link
            href={`/${locale}#work`}
            className="secondary-button self-start"
          >
            <span aria-hidden="true">←</span>

            {isGerman
              ? "Alle Projekte"
              : "All projects"}
          </Link>

          {nextProject && (
            <Link
              href={`/${locale}/projects/${nextProject.slug}`}
              className="
                block
                text-[var(--accent)]
                md:text-right
              "
            >
              <p className="mb-2 text-sm text-[var(--muted)]">
                {isGerman
                  ? "Nächstes Projekt"
                  : "Next investigation"}
              </p>

              <p className="text-xl">
                {nextProject.title}

                <span aria-hidden="true"> ↗</span>
              </p>

            </Link>
          )}

        </div>

      </div>

    </article>
  );
}