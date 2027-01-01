import Link from "next/link";

type ProjectCardProps = {
  title: string;
  intro: string;
  slug: string;
  locale: string;
};

export default function ProjectCard({
  title,
  intro,
  slug,
  locale,
}: ProjectCardProps) {
  const isGerman = locale === "de";

  return (
    <article
      className="
        surface-card
        flex h-full flex-col
        justify-between
        gap-6
        p-6
        transition-colors
        duration-300
        hover:border-[var(--accent)]
      "
    >
      <div>
        <h3 className="text-2xl leading-tight text-[var(--foreground)]">
          {title}
        </h3>

        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
          {intro}
        </p>
      </div>

      <div>
        <Link
          href={`/${locale}/projects/${slug}`}
          className="secondary-button"
        >
          <span>
            {isGerman
              ? "Projekt entdecken"
              : "Explore the project"}
          </span>

          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}