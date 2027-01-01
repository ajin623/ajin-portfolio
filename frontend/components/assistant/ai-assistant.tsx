"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "assistant" | "user";
  text: string;
};

const assistantContent = {
  en: {
    button: "Ask about my work",
    mobileButton: "Ask me",
    title: "Portfolio Guide",

    description:
      "Explore my projects, methods and findings.",

    welcome:
      "Curious about my journey? Ask me about my projects, what I've discovered, the technologies I use or what I'm currently exploring.",

    suggestions: [
      "What did you discover in ProcessIQ?",
      "What happened with OpsPilot delivery?",
      "What is TRACE AI?",
      "What are your career goals?",
    ],

    placeholder: "Ask a question...",
    inputLabel: "Your question",
    send: "Send question",
    reset: "Reset",
    close: "Close portfolio guide",
    loading: "Finding an answer...",

    error:
      "The assistant is temporarily unavailable. Please try again or explore my project pages directly.",

    notice:
      "Digital portfolio assistant. Answers are written in my voice using documented information. Each question is handled independently.",
  },

  de: {
    button: "Frag nach meinen Projekten",
    mobileButton: "Frag mich",
    title: "Portfolio-Assistent",

    description:
      "Entdecke meine Projekte, Methoden und Ergebnisse.",

    welcome:
      "Neugierig auf meinen Weg? Frag mich nach meinen Projekten, meinen Erkenntnissen, den verwendeten Technologien oder meinen aktuellen Interessen.",

    suggestions: [
      "Welche Ergebnisse zeigt ProcessIQ?",
      "Welche Ergebnisse hat OpsPilot?",
      "Was ist TRACE AI?",
      "Was sind deine beruflichen Ziele?",
    ],

    placeholder: "Stelle eine Frage...",
    inputLabel: "Deine Frage",
    send: "Frage senden",
    reset: "Zurücksetzen",
    close: "Portfolio-Assistent schließen",
    loading: "Antwort wird gesucht...",

    error:
      "Der Assistent ist momentan nicht verfügbar. Versuche es erneut oder entdecke direkt meine Projekte.",

    notice:
      "Digitaler Portfolio-Assistent. Die Antworten sind aus meiner Perspektive formuliert und basieren auf dokumentierten Informationen. Jede Frage wird unabhängig beantwortet.",
  },
};


/* API configuration */

function getApiBaseUrl() {
  const hostname = window.location.hostname;

  if (
    hostname === "localhost" ||
    hostname === "127.0.0.1"
  ) {
    return "http://127.0.0.1:8000";
  }

  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() ||
    "https://ajin-portfolio-backend-65x5.onrender.com"
  ).replace(/\/+$/, "");
}


/* Portfolio assistant */

function Assistant({
  locale,
}: {
  locale: "en" | "de";
}) {
  const content = assistantContent[locale];

  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: content.welcome,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const requestRef = useRef<AbortController | null>(
    null
  );


  /* Message scrolling */

  useEffect(() => {
    const container = messagesRef.current;

    if (!container || !open) return;

    container.scrollTop =
      messages.length === 1
        ? 0
        : container.scrollHeight;
  }, [messages, loading, open]);


  /* Focus management */

  useEffect(() => {
    if (!open) return;

    if (
      window.matchMedia("(min-width: 640px)").matches
    ) {
      inputRef.current?.focus();
    } else {
      panelRef.current?.focus();
    }
  }, [open]);


  /* Request cleanup */

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);


  function closeAssistant() {
    setOpen(false);
    launcherRef.current?.focus();
  }


  /* Send a question */

  async function sendMessage(question: string) {
    const cleanedQuestion = question.trim();

    if (
      !cleanedQuestion ||
      cleanedQuestion.length > 500 ||
      requestRef.current
    ) {
      return;
    }

    const controller = new AbortController();

    requestRef.current = controller;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: cleanedQuestion,
      },
    ]);

    setInput("");
    setLoading(true);

    const timeout = window.setTimeout(
      () => controller.abort(),
      45000
    );

    try {
      const response = await fetch(
        `${getApiBaseUrl()}/ask`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            message: cleanedQuestion,
            locale,
          }),

          signal: controller.signal,
        }
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data: {
        answer?: unknown;
      } = await response.json();

      if (
        typeof data.answer !== "string" ||
        !data.answer.trim()
      ) {
        throw new Error("Invalid response");
      }

      const answer = data.answer;

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: answer,
        },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: content.error,
        },
      ]);
    } finally {
      window.clearTimeout(timeout);
      requestRef.current = null;
      setLoading(false);
    }
  }


  function resetChat() {
    if (requestRef.current) return;

    setMessages([
      {
        role: "assistant",
        text: content.welcome,
      },
    ]);

    setInput("");
  }


  return (
    <>

      {/* Floating launcher */}

      <button
        ref={launcherRef}
        type="button"
        aria-label={content.button}
        aria-expanded={open}
        aria-controls={
          open ? "portfolio-assistant" : undefined
        }
        onClick={() => {
          if (open) {
            closeAssistant();
          } else {
            setOpen(true);
          }
        }}
        className="
          fixed bottom-4 right-3 z-[100]
          inline-flex min-h-11 items-center gap-2
          rounded-full
          border border-[var(--accent)]
          bg-[#101010]
          px-3 py-2
          text-xs text-[var(--foreground)]
          shadow-xl
          hover:bg-[#202020]
          focus-visible:outline-2
          focus-visible:outline-[var(--accent)]
          sm:bottom-5 sm:right-5
          sm:px-5 sm:py-3 sm:text-sm
        "
      >
        <span
          aria-hidden="true"
          className="
            h-2 w-2 rounded-full
            bg-[var(--accent)]
          "
        />

        <span className="sm:hidden">
          {content.mobileButton}
        </span>

        <span className="hidden sm:inline">
          {content.button}
        </span>
      </button>


      {/* Assistant panel */}

      {open && (
        <section
          ref={panelRef}
          tabIndex={-1}
          id="portfolio-assistant"
          aria-labelledby="assistant-title"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeAssistant();
            }
          }}
          className="
            fixed inset-x-3 bottom-[4.5rem] z-[110]
            flex max-h-[calc(100dvh-5.5rem)]
            flex-col overflow-hidden
            rounded-2xl
            border border-white/15
            bg-[#141414]
            shadow-2xl
            outline-none
            sm:left-auto sm:right-5
            sm:w-[430px]
            sm:rounded-3xl
          "
        >

          {/* Header */}

          <header
            className="
              flex items-start justify-between gap-3
              border-b border-white/10
              p-4 sm:p-5
            "
          >
            <div className="min-w-0">
              <h2
                id="assistant-title"
                className="text-xl text-[var(--accent)]"
              >
                {content.title}
              </h2>

              <p className="mt-2 text-sm text-[var(--muted)]">
                {content.description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetChat}
                disabled={loading}
                className="
                  min-h-11 rounded-lg
                  border border-white/10
                  px-3 text-xs
                  text-[var(--muted)]
                  hover:text-white
                  disabled:opacity-40
                "
              >
                {content.reset}
              </button>

              <button
                type="button"
                aria-label={content.close}
                onClick={closeAssistant}
                className="
                  min-h-11 min-w-11 rounded-lg
                  border border-white/10
                  text-xl text-[var(--muted)]
                  hover:text-white
                "
              >
                ×
              </button>
            </div>
          </header>


          {/* Message area */}

          <div
            ref={messagesRef}
            className="
              min-h-0 flex-1
              space-y-4 overflow-y-auto
              overscroll-contain
              p-4 sm:p-5
            "
          >
            <div
              role="log"
              aria-live="polite"
              className="space-y-3"
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`
                    whitespace-pre-wrap
                    break-words rounded-2xl
                    border border-white/10
                    p-4 text-sm leading-relaxed
                    text-[var(--foreground)]
                    ${
                      message.role === "user"
                        ? "ml-5 bg-white/[0.07]"
                        : "mr-3 bg-white/[0.025]"
                    }
                  `}
                >
                  {message.text}
                </div>
              ))}

              {loading && (
                <p
                  role="status"
                  className="py-2 text-sm text-[var(--accent)]"
                >
                  {content.loading}
                </p>
              )}
            </div>

            {messages.length === 1 && (
              <div className="grid gap-2">
                {content.suggestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      void sendMessage(question);
                    }}
                    className="
                      flex min-h-11
                      items-center justify-between gap-3
                      rounded-xl border border-white/10
                      px-4 py-3
                      text-left text-sm
                      text-[var(--muted)]
                      hover:border-[var(--accent)]
                      hover:text-[var(--foreground)]
                    "
                  >
                    <span>{question}</span>

                    <span
                      aria-hidden="true"
                      className="text-[var(--accent)]"
                    >
                      ↗
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>


          {/* Question input */}

          <div className="border-t border-white/10 p-3 sm:p-4">

            <form
              onSubmit={(event) => {
                event.preventDefault();
                void sendMessage(input);
              }}
              className="flex gap-2"
            >
              <label
                htmlFor="assistant-question"
                className="sr-only"
              >
                {content.inputLabel}
              </label>

              <input
                ref={inputRef}
                id="assistant-question"
                value={input}
                maxLength={500}
                onChange={(event) => {
                  setInput(event.target.value);
                }}
                placeholder={content.placeholder}
                className="
                  min-w-0 flex-1 rounded-xl
                  border border-white/15
                  bg-transparent px-3 py-3
                  text-base text-[var(--foreground)]
                  outline-none
                  placeholder:text-white/40
                  focus:border-[var(--accent)]
                  sm:text-sm
                "
              />

              <button
                type="submit"
                aria-label={content.send}
                disabled={loading || !input.trim()}
                className="
                  min-w-11 rounded-xl
                  border border-[var(--accent)]
                  text-lg text-[var(--accent)]
                  hover:bg-white/10
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                →
              </button>
            </form>

            <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
              {content.notice}
            </p>

          </div>

        </section>
      )}

    </>
  );
}


/* Language-specific assistant */

export default function AIAssistant({
  locale,
}: {
  locale: string;
}) {
  const language = locale === "de" ? "de" : "en";

  return (
    <Assistant
      key={language}
      locale={language}
    />
  );
}