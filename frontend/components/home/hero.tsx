import Link from "next/link";

type HeroProps = {
  locale: string;
  content: {
    eyebrow: string;
    title: string;
    description: string;
    rotatingLines: string[];
    primaryCta: string;
    secondaryCta: string;
  };
};

export default function Hero({ locale, content }: HeroProps) {
  const isGerman = locale === "de";

  return (
    <section id="home" className="hero-section">
      <div className="container-shell">
        <div className="hero-grid">

          {/* Introduction */}
          <div className="hero-copy-wrap">

            <p className="eyebrow">
              {content.eyebrow}
            </p>

            <h1 className="hero-title mt-5">
              {content.title}
            </h1>

            <p className="hero-copy mt-6">
              {content.description}
            </p>

            <p className="mt-5 text-sm text-[var(--accent)]">
              {content.rotatingLines[0]}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <Link
                href={`/${locale}#work`}
                className="primary-button"
              >
                {content.primaryCta}
                <span aria-hidden="true">↗</span>
              </Link>

              <Link
                href={`/${locale}#about`}
                className="secondary-button"
              >
                {content.secondaryCta}
              </Link>

            </div>
          </div>

          {/* Featured discovery */}
          <div className="surface-card p-6 md:p-8">

            <p className="eyebrow">
              OpsPilot · {isGerman ? "Datenanalyse" : "Data investigation"}
            </p>

            <h2 className="mt-5 text-2xl font-medium leading-tight md:text-3xl">
              {isGerman
                ? "Was passiert, wenn die Lieferleistung plötzlich sinkt?"
                : "What happens when delivery performance suddenly drops?"}
            </h2>

            <p className="mt-6 text-sm text-[var(--muted)]">
              {isGerman ? "Pünktliche Lieferungen" : "On-time delivery"}
            </p>

            {/* January */}
            <div className="mt-4">

              <div className="mb-2 flex justify-between text-sm">
                <span>{isGerman ? "Januar" : "January"} 2018</span>
                <span>93.44%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#76B89C]"
                  style={{ width: "93.44%" }}
                />
              </div>

            </div>

            {/* February */}
            <div className="mt-5">

              <div className="mb-2 flex justify-between text-sm">
                <span>{isGerman ? "Februar" : "February"} 2018</span>
                <span>84.01%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#D97878]"
                  style={{ width: "84.01%" }}
                />
              </div>

            </div>

            <div className="mt-8 border-t border-white/10 pt-5">

              <p className="text-4xl font-medium text-[#D97878]">
                {isGerman ? "−9,43" : "−9.43"}
              </p>

              <p className="mt-2 text-sm text-[var(--muted)]">
                {isGerman ? "Prozentpunkte" : "percentage points"}
              </p>

            </div>

            <Link
              href={`/${locale}/projects/opspilot-delivery-operations-analytics`}
              className="secondary-button mt-6"
            >
              {isGerman
                ? "Ergebnisse untersuchen"
                : "Investigate the findings"}

              <span aria-hidden="true">↗</span>
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}