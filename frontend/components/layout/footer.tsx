import Link from "next/link";

type FooterProps = {
  locale: string;
  dictionary: {
    footer: {
      smallLine: string;
    };
  };
};

export default function Footer({
  locale,
}: FooterProps) {
  const isGerman = locale === "de";
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10">

      <div
        className="
          container-shell
          flex
          flex-col
          items-center
          justify-between
          gap-4
          py-7
          text-sm
          text-[var(--muted)]
          sm:flex-row
        "
      >

        <p>© {year} Ajin Babu</p>

        <Link
          href={`/${locale}#work`}
          className="
            transition-colors
            hover:text-[var(--accent)]
          "
        >
          {isGerman
            ? "Projekte entdecken"
            : "Explore the projects"}
          {" "}↑
        </Link>

      </div>

    </footer>
  );
}