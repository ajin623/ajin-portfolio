type LearningSignalsSectionProps = {
  locale: string;
};

const learningContent = {
  en: {
    title: "Questions I'm exploring.",

    description:
      "Not every question needs an immediate answer. Some are worth investigating, experimenting with and returning to over time.",

    items: [
      {
        id: "data-trust",

        category: "Data Analytics",

        question:
          "What makes a business metric trustworthy?",

        preview:
          "A number can look convincing and still tell the wrong story.",

        explanation:
          "I am exploring how data quality, SQL, database design, validation and consistent metric definitions influence the reliability of business decisions.",

        focus:
          "Data modelling, analytical workflows and validation",
      },

      {
        id: "ai-reliability",

        category: "Applied AI",

        question:
          "How do we know when an AI answer is reliable?",

        preview:
          "A confident answer is not necessarily a correct answer.",

        explanation:
          "I am interested in how retrieval-augmented generation, evaluation methods, source verification and human oversight can make AI systems more dependable.",

        focus:
          "RAG, LLM evaluation, AI agents and responsible AI",
      },

      {
        id: "customer-analytics",

        category: "Customer Analytics",

        question:
          "Can data explain why customers stop coming back?",

        preview:
          "What happens after the first purchase may reveal more than the purchase itself.",

        explanation:
          "Through my current studies in AI-driven marketing, sales and customer analytics, I am exploring how customer behaviour, segmentation and retention analysis can support better business decisions.",

        focus:
          "Customer behaviour, segmentation and retention analytics",
      },
    ],

    focusLabel: "What I'm learning about",
  },

  de: {
    title: "Fragen, die mich beschäftigen.",

    description:
      "Nicht jede Frage braucht sofort eine Antwort. Manche verdienen Zeit, Experimente und eine genauere Untersuchung.",

    items: [
      {
        id: "data-trust",

        category: "Datenanalyse",

        question:
          "Was macht eine Unternehmenskennzahl vertrauenswürdig?",

        preview:
          "Eine überzeugende Zahl kann trotzdem eine falsche Geschichte erzählen.",

        explanation:
          "Ich beschäftige mich damit, wie Datenqualität, SQL, Datenbankdesign, Validierung und einheitliche Kennzahlendefinitionen die Zuverlässigkeit geschäftlicher Entscheidungen beeinflussen.",

        focus:
          "Datenmodellierung, analytische Workflows und Validierung",
      },

      {
        id: "ai-reliability",

        category: "Angewandte KI",

        question:
          "Woher wissen wir, ob eine KI-Antwort zuverlässig ist?",

        preview:
          "Eine selbstbewusst formulierte Antwort ist nicht unbedingt richtig.",

        explanation:
          "Mich interessiert, wie Retrieval-Augmented Generation, Evaluationsmethoden, Quellenüberprüfung und menschliche Kontrolle KI-Systeme zuverlässiger machen können.",

        focus:
          "RAG, LLM-Evaluation, KI-Agenten und verantwortungsvolle KI",
      },

      {
        id: "customer-analytics",

        category: "Customer Analytics",

        question:
          "Können Daten erklären, warum Kunden nicht zurückkommen?",

        preview:
          "Was nach dem ersten Kauf passiert, kann besonders aufschlussreich sein.",

        explanation:
          "Im Rahmen meines aktuellen Studiums zu KI-gestütztem Marketing, Vertrieb und Customer Analytics beschäftige ich mich damit, wie Kundenverhalten, Segmentierung und Kundenbindungsanalysen bessere Entscheidungen unterstützen können.",

        focus:
          "Kundenverhalten, Segmentierung und Kundenbindung",
      },
    ],

    focusLabel: "Meine aktuellen Lernschwerpunkte",
  },
};

export default function LearningSignalsSection({
  locale,
}: LearningSignalsSectionProps) {
  const content =
    learningContent[locale === "de" ? "de" : "en"];

  return (
    <section
      id="learning-signals"
      className="section-space scroll-mt-24"
    >
      <div className="container-shell">

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Section introduction */}

          <div className="max-w-xl">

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
                text-lg
                leading-relaxed
                text-[var(--muted)]
              "
            >
              {content.description}
            </p>

          </div>

          {/* Interactive notebook */}

          <div className="grid gap-4">

            {content.items.map((item) => (
              <details
                key={item.id}
                className="
                  group
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.025]
                  transition-colors
                  duration-300
                  hover:border-[var(--accent)]
                  open:border-[var(--accent)]
                "
              >

                <summary
                  className="
                    flex
                    cursor-pointer
                    list-none
                    items-start
                    justify-between
                    gap-5
                    rounded-2xl
                    p-6
                    focus-visible:outline-2
                    focus-visible:outline-[var(--accent)]
                    md:p-7
                    [&::-webkit-details-marker]:hidden
                  "
                >

                  <div>

                    <p className="text-sm text-[var(--accent)]">
                      {item.category}
                    </p>

                    <h3 className="mt-3 text-2xl leading-tight">
                      {item.question}
                    </h3>

                    <p
                      className="
                        mt-3
                        leading-relaxed
                        text-[var(--muted)]
                      "
                    >
                      {item.preview}
                    </p>

                  </div>

                  <span
                    aria-hidden="true"
                    className="
                      mt-2
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/15
                      text-xl
                      text-[var(--accent)]
                      transition-transform
                      duration-300
                      group-open:rotate-45
                      motion-reduce:transition-none
                    "
                  >
                    +
                  </span>

                </summary>

                <div className="px-6 pb-7 md:px-7">

                  <div className="border-t border-white/10 pt-5">

                    <p
                      className="
                        text-base
                        leading-relaxed
                        text-[var(--foreground)]
                      "
                    >
                      {item.explanation}
                    </p>

                    <p
                      className="
                        mt-6
                        text-sm
                        text-[var(--muted)]
                      "
                    >
                      {content.focusLabel}
                    </p>

                    <p
                      className="
                        mt-2
                        leading-relaxed
                        text-[var(--accent)]
                      "
                    >
                      {item.focus}
                    </p>

                  </div>

                </div>

              </details>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}