import Link from "next/link";

import LanguageSwitcher from "./language-switcher";

type NavbarProps = {
  locale: string;

  dictionary: {
    nav: {
      home: string;
      work: string;
      about: string;
      contact: string;
    };
  };
};

export default function Navbar({
  locale,
  dictionary,
}: NavbarProps) {
  const nav = dictionary.nav;

  const links = [
    {
      label: nav.home,
      href: `/${locale}#home`,
    },
    {
      label: nav.work,
      href: `/${locale}#work`,
    },
    {
      label: nav.about,
      href: `/${locale}#about`,
    },
    {
      label: nav.contact,
      href: `/${locale}#contact`,
    },
  ];

  return (
    <header
      className="
        sticky
        top-0
        z-50
        border-b
        border-white/10
        bg-[#0b0b0c]/95
        backdrop-blur-xl
      "
    >
      <div
        className="
          container-shell
          grid
          grid-cols-[minmax(0,1fr)_auto]
          items-center
          gap-x-3
          gap-y-2
          py-3
          md:grid-cols-[1fr_auto_1fr]
          md:gap-6
          md:py-4
        "
      >

        {/* Personal identity */}

        <Link
          href={`/${locale}#home`}
          className="
            order-1
            inline-flex
            min-h-11
            items-center
            text-sm
            font-semibold
            uppercase
            tracking-[0.12em]
            text-[var(--foreground)]
            focus-visible:outline-2
            focus-visible:outline-[var(--accent)]
            md:tracking-[0.2em]
          "
        >
          Ajin Babu
        </Link>


        {/* Main navigation */}

        <nav
          aria-label={
            locale === "de"
              ? "Hauptnavigation"
              : "Main navigation"
          }
          className="
            order-3
            col-span-2
            grid
            grid-cols-4
            border-t
            border-white/10
            pt-2
            md:order-2
            md:col-span-1
            md:flex
            md:items-center
            md:gap-6
            md:border-0
            md:pt-0
          "
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="
                flex
                min-h-11
                items-center
                justify-center
                rounded-md
                px-1
                text-[13px]
                text-[var(--muted)]
                transition-colors
                hover:text-[var(--foreground)]
                focus-visible:outline-2
                focus-visible:outline-[var(--accent)]
                md:text-sm
              "
            >
              {link.label}
            </Link>
          ))}
        </nav>


        {/* Language selection */}

        <div
          className="
            order-2
            justify-self-end
            md:order-3
          "
        >
          <LanguageSwitcher locale={locale} />
        </div>

      </div>
    </header>
  );
}