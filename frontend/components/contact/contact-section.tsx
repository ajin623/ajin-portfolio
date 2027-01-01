type ContactSectionProps = {
  locale: string;
};

const contactLinks = {
  email: "ajin91726@gmail.com",
  linkedin: "https://linkedin.com/in/ajin-babu7",
  github: "https://github.com/ajin623",
  instagram: "https://www.instagram.com/__aj.i.n_",
};

const contactContent = {
  en: {
    title: "What are you working on?",

    description:
      "I'm interested in conversations about data, business processes and responsible AI — especially where technology can help solve a meaningful problem.",

    invitation:
      "Whether it's an opportunity, a project idea or simply an interesting question, I'd love to hear from you.",

    emailButton: "Start a conversation",

    linkedinButton: "Connect on LinkedIn",

    githubButton: "Explore my GitHub",

    instagramButton: "Find me on Instagram",

    location: "Based in Berlin, Germany",
  },

  de: {
    title: "Woran arbeitest du gerade?",

    description:
      "Mich interessieren Gespräche über Daten, Geschäftsprozesse und verantwortungsvolle KI – besonders dort, wo Technologie zur Lösung relevanter Probleme beitragen kann.",

    invitation:
      "Ob berufliche Möglichkeit, Projektidee oder einfach eine interessante Frage – ich freue mich auf den Austausch.",

    emailButton: "Kontakt aufnehmen",

    linkedinButton: "Auf LinkedIn vernetzen",

    githubButton: "Mein GitHub entdecken",

    instagramButton: "Auf Instagram folgen",

    location: "Berlin, Deutschland",
  },
};

export default function ContactSection({
  locale,
}: ContactSectionProps) {
  const content =
    contactContent[locale === "de" ? "de" : "en"];

  const socialLinks = [
    {
      name: "Email",
      text: contactLinks.email,
      href: `mailto:${contactLinks.email}`,
      external: false,
    },

    {
      name: "LinkedIn",
      text: content.linkedinButton,
      href: contactLinks.linkedin,
      external: true,
    },

    {
      name: "GitHub",
      text: content.githubButton,
      href: contactLinks.github,
      external: true,
    },

    {
      name: "Instagram",
      text: content.instagramButton,
      href: contactLinks.instagram,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="section-space scroll-mt-24"
    >
      <div className="container-shell">

        <div
          className="
            surface-card
            overflow-hidden
            p-7
            md:p-12
            lg:p-14
          "
        >

          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">

            {/* Conversation invitation */}

            <div className="max-w-3xl">

              <h2
                className="
                  text-[clamp(2.5rem,5vw,4.5rem)]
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
                  md:text-xl
                "
              >
                {content.description}
              </p>

              <p
                className="
                  mt-5
                  leading-relaxed
                  text-[var(--muted)]
                "
              >
                {content.invitation}
              </p>

              <div className="mt-8">

                <a
                  href={`mailto:${contactLinks.email}`}
                  className="primary-button"
                >
                  <span>{content.emailButton}</span>

                  <span aria-hidden="true">↗</span>
                </a>

              </div>

            </div>

            {/* Contact and social links */}

            <div className="flex flex-col justify-center">

              <div className="divide-y divide-white/10">

                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target={
                      link.external
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      link.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="
                      group
                      flex
                      items-center
                      justify-between
                      gap-4
                      py-5
                      transition-colors
                    "
                  >

                    <div className="min-w-0">

                      <p className="text-sm text-[var(--muted)]">
                        {link.name}
                      </p>

                      <p
                        className="
                          mt-2
                          break-words
                          text-xl
                          text-[var(--foreground)]
                          transition-colors
                          group-hover:text-[var(--accent)]
                        "
                      >
                        {link.text}
                      </p>

                    </div>

                    <span
                      aria-hidden="true"
                      className="
                        shrink-0
                        text-[var(--accent)]
                        transition-transform
                        group-hover:-translate-y-1
                        motion-reduce:transition-none
                      "
                    >
                      ↗
                    </span>

                  </a>
                ))}

              </div>

            </div>

          </div>

          {/* Location */}

          <div
            className="
              mt-10
              flex
              items-center
              gap-3
              border-t
              border-white/10
              pt-6
              text-sm
              text-[var(--muted)]
            "
          >

            <span
              aria-hidden="true"
              className="
                h-2
                w-2
                rounded-full
                bg-[var(--accent)]
              "
            />

            <span>{content.location}</span>

          </div>

        </div>

      </div>
    </section>
  );
}