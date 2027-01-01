import Link from "next/link";

type AboutSectionProps = {
  locale: string;
};

const aboutContent = {
  en: {
    title: "The business behind the data.",

    introduction:
      "My journey into artificial intelligence began with understanding how businesses work.",

    paragraphs: [
      "I studied Financial Accounting and Auditing in Mumbai, where I developed an understanding of financial information, business processes and organisational decisions.",

      "Today, I am pursuing a Master's degree in Artificial Intelligence in Business in Berlin. My focus has expanded from understanding what happened in a business to investigating why it happened and what could be improved.",

      "Whether I am examining purchasing processes, delivery performance or AI adoption risks, I am interested in connecting technical evidence with meaningful business questions.",
    ],

    currentTitle: "Where I am now",

    currentDescription:
      "M.Sc. Artificial Intelligence in Business at SRH University of Applied Sciences, Berlin.",

    availability:
      "Open to internship and working-student opportunities in Berlin.",

    approachTitle: "How I approach a problem",

    approaches: [
      {
        title: "Understand the business.",
        description:
          "Before choosing a technology, understand the process, the people involved and the decision that needs to be made.",
        project: "Explore STRIDE-X",
        slug: "operations-intelligence-dashboard",
      },

      {
        title: "Investigate the evidence.",
        description:
          "Look beyond the headline metric. Examine the data, test assumptions and understand the limitations.",
        project: "Explore ProcessIQ",
        slug: "processiq",
      },

      {
        title: "Question the solution.",
        description:
          "Not every problem needs AI. A useful solution should be appropriate, understandable and responsible.",
        project: "Explore TRACE AI",
        slug: "trace-ai",
      },
    ],

    contactButton: "Let's start a conversation",
  },

  de: {
    title: "Das Geschäft hinter den Daten.",

    introduction:
      "Mein Weg zur künstlichen Intelligenz begann mit der Frage, wie Unternehmen funktionieren.",

    paragraphs: [
      "In Mumbai studierte ich Financial Accounting and Auditing und entwickelte dabei ein Verständnis für Finanzinformationen, Geschäftsprozesse und unternehmerische Entscheidungen.",

      "Heute studiere ich Artificial Intelligence in Business im Master an der SRH University in Berlin. Mein Interesse hat sich erweitert: Ich möchte nicht nur verstehen, was in einem Unternehmen passiert ist, sondern auch warum und was verbessert werden könnte.",

      "Ob Einkaufsprozesse, Lieferperformance oder Risiken beim Einsatz von KI – mich interessiert die Verbindung zwischen technischen Erkenntnissen und relevanten geschäftlichen Fragestellungen.",
    ],

    currentTitle: "Meine aktuelle Situation",

    currentDescription:
      "M.Sc. Artificial Intelligence in Business an der SRH University of Applied Sciences in Berlin.",

    availability:
      "Offen für Praktika und Werkstudententätigkeiten in Berlin.",

    approachTitle: "Wie ich an Probleme herangehe",

    approaches: [
      {
        title: "Das Geschäft verstehen.",
        description:
          "Vor der Auswahl einer Technologie müssen der Prozess, die beteiligten Personen und die zu treffende Entscheidung verstanden werden.",
        project: "STRIDE-X entdecken",
        slug: "operations-intelligence-dashboard",
      },

      {
        title: "Die Daten untersuchen.",
        description:
          "Hinter Kennzahlen schauen, Daten analysieren, Annahmen überprüfen und ihre Grenzen verstehen.",
        project: "ProcessIQ entdecken",
        slug: "processiq",
      },

      {
        title: "Die Lösung hinterfragen.",
        description:
          "Nicht jedes Problem braucht KI. Eine sinnvolle Lösung sollte angemessen, verständlich und verantwortungsvoll sein.",
        project: "TRACE AI entdecken",
        slug: "trace-ai",
      },
    ],

    contactButton: "Lass uns ins Gespräch kommen",
  },
};

export default function AboutSection({
  locale,
}: AboutSectionProps) {
  const content =
    aboutContent[locale === "de" ? "de" : "en"];

  return (
    <section
      id="about"
      className="section-space scroll-mt-24"
    >
      <div className="container-shell">

        {/* Personal story introduction */}

        <div className="mb-12 max-w-4xl">

          <h2
            className="
              text-[clamp(2.4rem,5vw,4rem)]
              leading-tight
              tracking-[-0.025em]
              text-[var(--foreground)]
            "
          >
            {content.title}
          </h2>

          <p
            className="
              mt-6
              max-w-3xl
              text-xl
              leading-relaxed
              text-[var(--accent)]
              md:text-2xl
            "
          >
            {content.introduction}
          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">

          {/* Personal narrative */}

          <div className="flex flex-col">

            <div className="grid gap-6">

              {content.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="
                    max-w-2xl
                    text-lg
                    leading-relaxed
                    text-[var(--muted)]
                  "
                >
                  {paragraph}
                </p>
              ))}

            </div>

            {/* Current direction */}

            <div
              className="
                mt-10
                border-l-2
                border-[var(--accent)]
                pl-6
              "
            >

              <h3 className="text-xl text-[var(--foreground)]">
                {content.currentTitle}
              </h3>

              <p className="mt-3 leading-relaxed text-[var(--muted)]">
                {content.currentDescription}
              </p>

              <p className="mt-4 leading-relaxed text-[var(--accent)]">
                {content.availability}
              </p>

            </div>

            <div className="mt-8">

              <Link
                href={`/${locale}#contact`}
                className="primary-button"
              >
                <span>{content.contactButton}</span>

                <span aria-hidden="true">↗</span>
              </Link>

            </div>

          </div>

          {/* Analytical approach */}

          <aside className="surface-card p-6 md:p-8">

            <h3
              className="
                mb-8
                text-3xl
                tracking-[-0.02em]
                text-[var(--foreground)]
              "
            >
              {content.approachTitle}
            </h3>

            <div className="divide-y divide-white/10">

              {content.approaches.map((approach) => (
                <div
                  key={approach.slug}
                  className="py-6 first:pt-0 last:pb-0"
                >

                  <h4 className="text-2xl leading-tight text-[var(--foreground)]">
                    {approach.title}
                  </h4>

                  <p className="mt-3 leading-relaxed text-[var(--muted)]">
                    {approach.description}
                  </p>

                  <Link
                    href={`/${locale}/projects/${approach.slug}`}
                    className="
                      mt-4
                      inline-flex
                      items-center
                      gap-2
                      text-sm
                      text-[var(--accent)]
                      underline-offset-4
                      hover:underline
                    "
                  >
                    <span>{approach.project}</span>

                    <span aria-hidden="true">↗</span>
                  </Link>

                </div>
              ))}

            </div>

          </aside>

        </div>

      </div>
    </section>
  );
}