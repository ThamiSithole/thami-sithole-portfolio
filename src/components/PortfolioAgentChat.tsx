"use client";

import Image from "next/image";
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const starterPrompts = [
  "What did Thami build?",
  "Which project shows backend and RLS work?",
  "Tell me about OpenGradeLoop.",
  "How can I contact Thami?",
];

export default function PortfolioAgentChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    inputRef.current?.focus();

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendMessage = async (message: string) => {
    const cleanMessage = message.trim();
    if (!cleanMessage || loading) return;

    setError("");
    setInput("");
    setLoading(true);

    const history = [...messages, { role: "user" as const, content: cleanMessage }]
      .slice(-6)
      .map(({ role, content }) => ({ role, content }));

    setMessages((current) => [...current, { role: "user", content: cleanMessage }]);

    try {
      const response = await fetch("/api/portfolio-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: cleanMessage, history: history.slice(0, -1) }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok) {
        throw new Error(data.error || "The portfolio guide could not answer right now.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply || "I could not prepare an answer right now." },
      ]);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "The portfolio guide is unavailable.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (input.trim() && !loading) {
        void sendMessage(input);
      }
    }
  };

  return (
    <div className="portfolio-agent-shell">
      {open ? (
        <div
          id="portfolio-agent-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-agent-title"
          className="portfolio-agent-panel card"
        >
          <header className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <p className="eyebrow">Portfolio guide</p>
              <h2 id="portfolio-agent-title" className="mt-1 text-sm font-bold text-text">
                Ask about Thami&apos;s work
              </h2>
            </div>
            <button
              type="button"
              className="tap-target inline-flex size-11 items-center justify-center rounded-[var(--radius-card)] border border-line text-muted hover:border-accent hover:text-text"
              aria-label="Close portfolio guide"
              onClick={() => {
                setOpen(false);
                launcherRef.current?.focus();
              }}
            >
              <span aria-hidden="true" className="text-xl leading-none">×</span>
            </button>
          </header>

          <div className="portfolio-agent-messages" aria-live="polite" aria-busy={loading}>
            {messages.length === 0 ? (
              <div>
                <p className="text-sm leading-relaxed text-muted">
                  I can help explain Thami&apos;s projects, skills and fit for a role or collaboration.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="rounded-[var(--radius-card)] border border-line px-3 py-2 text-left text-xs font-semibold text-text hover:border-accent"
                      onClick={() => void sendMessage(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`portfolio-agent-message ${message.role === "user" ? "portfolio-agent-message-user" : "portfolio-agent-message-assistant"}`}
              >
                <span className="sr-only">{message.role === "user" ? "You: " : "Portfolio guide: "}</span>
                {message.content}
              </div>
            ))}

            {loading ? (
              <div className="portfolio-agent-message portfolio-agent-message-assistant">
                <span className="portfolio-agent-loading" aria-label="Thinking">
                  Thinking
                </span>
              </div>
            ) : null}

            {error ? (
              <p className="rounded-[var(--radius-card)] border border-accent/50 bg-accent/10 p-3 text-xs text-text" role="alert">
                {error}
              </p>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-line p-3">
            <label htmlFor="portfolio-agent-input" className="sr-only">
              Ask the portfolio guide
            </label>
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                id="portfolio-agent-input"
                rows={2}
                maxLength={500}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleTextareaKeyDown}
                placeholder="Ask about projects, skills or contact..."
                className="min-h-11 flex-1 resize-none rounded-[var(--radius-card)] border border-line bg-ink px-3 py-2 text-sm text-text placeholder:text-muted focus:border-accent focus:outline-none"
                disabled={loading}
              />
              <button
                type="submit"
                className="hero-primary-cta tap-target size-11 shrink-0 p-0"
                aria-label="Send message"
                disabled={loading || !input.trim()}
              >
                <Image src="/assets/icons/external-link.svg" alt="" aria-hidden="true" width={18} height={18} unoptimized className="size-4 -rotate-45" />
              </button>
            </div>
            <p className="mt-2 text-[11px] text-muted">
              AI guide based on this portfolio&apos;s public content.
            </p>
          </form>
        </div>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        className="portfolio-agent-launcher tap-target"
        aria-expanded={open}
        aria-controls="portfolio-agent-panel"
        aria-label={open ? "Close portfolio guide" : "Ask the portfolio guide"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? (
          <span aria-hidden="true" className="text-xl leading-none">×</span>
        ) : (
          <span aria-hidden="true" className="font-mono text-sm font-bold">Ask</span>
        )}
      </button>
    </div>
  );
}
