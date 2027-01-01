import Image from "next/image";
import Link from "next/link";

import ProjectCard from "./project-card";
import { projectContent } from "@/content/project-content";

type WorkSectionProps = {
  locale: string;
  content: {
    eyebrow: string;
    title: string;
    description: string;
  };
};

export default function WorkSection({
  locale,
}: WorkSectionProps) {
  const isGerman = locale === "de";

  const projects =
    projectContent[isGerman ? "de" : "en"].projects;

  const featuredSlugs = [
    "processiq",
    "opspilot-delivery-operations-analytics",
    "trace-ai",
  ];

  const otherProjects = projects.filter(
    (project) => !featuredSlugs.includes(project.slug)
  );

  const processIQ = projects.find(
    (project) => project.slug === "processiq"
  );

  const opsPilot = projects.find(
    (project) =>
      project.slug === "opspilot-delivery-operations-analytics"
  );

  const traceAI = projects.find(
    (project) => project.slug === "trace-ai"
  );

  return (
    <section
      id="work"
      className="section-space scroll-mt-24"
    >
      <div className="container-shell">

        {/* Section introduction */}

        <div className="mb-12 max-w-3xl">
          <h2
            className="
              text-[clamp(2.4rem,5vw,4rem)]
              leading-tight
              tracking-[-0.025em]
              text-[var(--foreground)]
            "
          >
            {isGerman
              ? "Entdecke meine Analysen."
              : "Explore the investigations."}
          </h2>

          <p
            className="
              mt-5
              max-w-2xl
              text-lg
              leading-relaxed
              text-[var(--muted)]
            "
          >
            {isGerman
              ? "Jedes Projekt beginnt mit einer Frage. Die Antworten entstehen durch Daten, Experimente und kritisches Denken."
              : "Every project begins with a question. The answers emerge through data, experimentation and critical thinking."}
          </p>
        </div>

        {/* Featured project: ProcessIQ */}

        {processIQ && (
          <article
            className="
              surface-card
              mb-6
              overflow-hidden
            "
          >
            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

              <div
                className="
                  flex flex-col
                  justify-center
                  p-7
                  md:p-10
                "
              >
                <p className="eyebrow">
                  ProcessIQ · Process Intelligence
                </p>

                <h3
                  className="
                    mt-5
                    text-[clamp(1.9rem,3.5vw,3rem)]
                    leading-tight
                    tracking-[-0.02em]
                  "
                >
                  {isGerman
                    ? "Wo geht im Einkaufsprozess Zeit verloren?"
                    : "Where does time disappear in a purchasing process?"}
                </h3>

                <p className="mt-5 leading-relaxed text-[var(--muted)]">
                  {isGerman
                    ? "Eine Untersuchung historischer Einkaufsprozesse, um Wartezeiten, Prozessvarianten und mögliche Engpässe sichtbar zu machen."
                    : "An investigation of historical purchasing processes to uncover waiting times, process variants and potential bottlenecks."}
                </p>

                <div
                  className="
                    my-7
                    grid grid-cols-2
                    gap-4
                    border-y
                    border-white/10
                    py-6
                  "
                >
                  <div>
                    <p className="text-3xl text-[var(--accent)]">
                      {isGerman ? "1,60 Mio." : "1.60M"}
                    </p>

                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {isGerman
                        ? "Analysierte Ereignisse"
                        : "Events analysed"}
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl text-[var(--accent)]">
                      {isGerman ? "251.734" : "251,734"}
                    </p>

                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {isGerman
                        ? "Bestellpositionen"
                        : "Purchase order items"}
                    </p>
                  </div>
                </div>

                <div>
                  <Link
                    href={`/${locale}/projects/${processIQ.slug}`}
                    className="primary-button"
                  >
                    <span>
                      {isGerman
                        ? "Prozess untersuchen"
                        : "Investigate the process"}
                    </span>

                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>

              <div
                className="
                  flex flex-col
                  justify-center
                  border-t
                  border-white/10
                  bg-black/20
                  p-5
                  md:p-7
                  lg:border-l
                  lg:border-t-0
                "
              >
                <figure>
                  <div
                    className="
                      relative
                      aspect-video
                      overflow-hidden
                      rounded-xl
                      border
                      border-white/10
                      bg-black
                    "
                  >
                    <Image
                      src="/projects/processiq-dashboard.png"
                      alt={
                        isGerman
                          ? "Originales ProcessIQ Power-BI-Dashboard zur Einkaufsprozessanalyse"
                          : "Original ProcessIQ Power BI dashboard for purchasing process analysis"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 650px"
                      className="object-contain"
                    />
                  </div>

                  <figcaption className="mt-4 text-sm text-[var(--muted)]">
                    {isGerman
                      ? "Originales Power-BI-Dashboard · BPI Challenge 2019"
                      : "Original Power BI dashboard · BPI Challenge 2019"}
                  </figcaption>
                </figure>

                <a
                  href="https://github.com/ajin623/processiq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    mt-5
                    self-start
                    text-sm
                    text-[var(--accent)]
                    underline-offset-4
                    hover:underline
                  "
                >
                  {isGerman
                    ? "Quellcode ansehen"
                    : "View source code"}{" "}
                  ↗
                </a>
              </div>

            </div>
          </article>
        )}

        {/* OpsPilot and TRACE AI */}

        <div className="grid gap-6 lg:grid-cols-2">

          {/* OpsPilot */}

          {opsPilot && (
            <article
              className="
                surface-card
                flex flex-col
                overflow-hidden
              "
            >
              <div className="p-7 md:p-8">

                <p className="eyebrow">
                  OpsPilot · Operations Analytics
                </p>

                <h3 className="mt-5 text-3xl leading-tight">
                  {isGerman
                    ? "Warum verschlechterte sich die Lieferperformance?"
                    : "What went wrong with delivery performance?"}
                </h3>

                <p className="mt-4 leading-relaxed text-[var(--muted)]">
                  {isGerman
                    ? "Eine datenbasierte Untersuchung der Lieferverschlechterung anhand historischer E-Commerce-Bestellungen."
                    : "A data-driven investigation of delivery deterioration using historical e-commerce orders."}
                </p>

                <div
                  className="
                    my-6
                    grid grid-cols-2
                    gap-4
                    border-y
                    border-white/10
                    py-5
                  "
                >
                  <div>
                    <p className="text-3xl text-[var(--accent)]">
                      {isGerman ? "99.441" : "99,441"}
                    </p>

                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {isGerman
                        ? "Bestellungen"
                        : "Orders analysed"}
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl text-[#d68d8d]">
                      {isGerman ? "−9,43" : "−9.43"}
                    </p>

                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {isGerman
                        ? "Prozentpunkte Rückgang"
                        : "Percentage point decline"}
                    </p>
                  </div>
                </div>

                <figure>
                  <div
                    className="
                      relative
                      aspect-video
                      overflow-hidden
                      rounded-xl
                      border
                      border-white/10
                      bg-black
                    "
                  >
                    <Image
                      src="/projects/opspilot-dashboard.png"
                      alt={
                        isGerman
                          ? "Originales OpsPilot-Dashboard zur Lieferperformance"
                          : "Original OpsPilot delivery operations dashboard"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 550px"
                      className="object-contain"
                    />
                  </div>

                  <figcaption className="mt-3 text-sm text-[var(--muted)]">
                    {isGerman
                      ? "Originales Power-BI-Dashboard"
                      : "Original Power BI dashboard"}
                  </figcaption>
                </figure>

              </div>

              <div className="mt-auto flex flex-wrap items-center gap-5 px-7 pb-7 md:px-8">

                <Link
                  href={`/${locale}/projects/${opsPilot.slug}`}
                  className="secondary-button"
                >
                  {isGerman
                    ? "Ergebnisse untersuchen"
                    : "Investigate the findings"}{" "}
                  ↗
                </Link>

                <a
                  href="https://github.com/ajin623/ops-pilot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    text-sm
                    text-[var(--accent)]
                    underline-offset-4
                    hover:underline
                  "
                >
                  {isGerman
                    ? "Quellcode"
                    : "Source code"}{" "}
                  ↗
                </a>

              </div>
            </article>
          )}

          {/* TRACE AI */}

          {traceAI && (
            <article
              className="
                surface-card
                flex flex-col
                p-7
                md:p-8
              "
            >
              <p className="eyebrow">
                TRACE AI · AI Governance
              </p>

              <h3 className="mt-5 text-3xl leading-tight">
                {isGerman
                  ? "Wann sollte ein Unternehmen Nein zu KI sagen?"
                  : "When should a business say no to AI?"}
              </h3>

              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                {isGerman
                  ? "Ein akademisches Teamprojekt zur strukturierten Bewertung von KI-Risiken und organisatorischer Reife."
                  : "An academic team project exploring AI risk, organisational readiness and responsible adoption."}
              </p>

              {/* Illustrative decision scenario */}

              <div
                className="
                  my-6
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/20
                  p-5
                "
              >
                <p className="text-sm text-[var(--accent)]">
                  {isGerman
                    ? "Beispielszenario"
                    : "Decision scenario"}
                </p>

                <p className="mt-3 text-xl leading-relaxed">
                  {isGerman
                    ? "Ein Mitarbeiter möchte vertrauliche Unternehmensdokumente in ein öffentliches KI-Tool hochladen."
                    : "An employee wants to upload confidential company documents into a public AI tool."}
                </p>

                <details
                  className="
                    mt-5
                    rounded-xl
                    border
                    border-white/10
                    p-4
                  "
                >
                  <summary className="cursor-pointer text-[var(--accent)]">
                    {isGerman
                      ? "Was sollte zuerst geprüft werden?"
                      : "What should be checked first?"}
                  </summary>

                  <div className="mt-4 border-t border-white/10 pt-4">

                    <p className="text-[#d4b483]">
                      {isGerman
                        ? "Vorläufige Entscheidung: pausieren"
                        : "Preliminary decision: pause"}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {isGerman
                        ? "Vor der Nutzung sollten Datenklassifizierung, Berechtigungen, Datenschutz und geeignete Sicherheitsmaßnahmen geprüft werden."
                        : "Before proceeding, assess data classification, authorisation, privacy requirements and appropriate security safeguards."}
                    </p>

                  </div>
                </details>

                <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
                  {isGerman
                    ? "Illustratives Beispiel, keine produktive Risikobewertung."
                    : "Illustrative example, not a production risk assessment."}
                </p>
              </div>

              <div className="mt-auto">
                <Link
                  href={`/${locale}/projects/${traceAI.slug}`}
                  className="secondary-button"
                >
                  {isGerman
                    ? "Bewertungsansatz entdecken"
                    : "Explore the framework"}{" "}
                  ↗
                </Link>
              </div>

            </article>
          )}

        </div>

        {/* Supporting projects */}

        <div className="mt-16">

          <h2 className="text-3xl tracking-[-0.02em]">
            {isGerman
              ? "Weitere Projekte entdecken"
              : "More to discover"}
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                locale={locale}
                slug={project.slug}
                title={project.title}
                intro={project.intro}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}