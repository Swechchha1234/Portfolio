"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Star,
  Send,
  Loader2,
  CheckCircle2,
  CornerDownRight,
  AlertCircle,
  Lock,
} from "lucide-react";
import { sendViaDirectEmailRelay } from "@/lib/directEmail";
import { checkEmailSyntaxAndDomain } from "@/lib/emailCheck";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const PINNED_FAQS: FaqItem[] = [
  {
    id: "faq-availability",
    question: "Are you currently open to full-time roles or freelance work?",
    answer:
      "Yes! I am open to both full-time software engineering opportunities (React, Next.js, Node.js, full-stack, and AI-enabled products) as well as freelance web, API, and chatbot/RAG projects.",
  },
  {
    id: "faq-stack",
    question: "What technologies do you specialize in for client projects?",
    answer:
      "I primarily ship with React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, MySQL, REST/GraphQL APIs, Strapi CMS, Stripe, and AWS EC2 — plus AI integrations using Python, FastAPI, LLMs, and RAG.",
  },
  {
    id: "faq-hire",
    question: "How quickly do you respond to questions or inquiries?",
    answer:
      "Usually within 24 hours. Your message and email go privately straight to my inbox — nothing submitted here is posted publicly on the website.",
  },
];

export function CommunityQA() {
  const [mode, setMode] = useState<"question" | "feedback">("question");
  const [author, setAuthor] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [activationNote, setActivationNote] = useState("");

  const liveEmailCheck = email.trim() ? checkEmailSyntaxAndDomain(email) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuggestion(null);
    setSentTo(null);
    setActivationNote("");

    if (author.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }

    const emailCheck = checkEmailSyntaxAndDomain(email);
    if (!emailCheck.valid) {
      setError(emailCheck.error || "Please enter a valid email address.");
      setSuggestion(emailCheck.suggestion || null);
      return;
    }

    if (message.trim().length < 5) {
      setError("Please write at least 5 characters.");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    setSubmitting(true);
    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: mode,
          author: author.trim(),
          email: cleanEmail,
          role: role.trim(),
          rating: mode === "feedback" ? rating : undefined,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not send right now. Please check your details.");
        setSuggestion(data?.suggestion || null);
        return;
      }

      if (data.relay === "formsubmit" && data.toEmail) {
        const relayed = await sendViaDirectEmailRelay({
          toEmail: data.toEmail,
          replyTo: data.replyTo || cleanEmail,
          subject:
            data.subject ||
            (mode === "question"
              ? `Portfolio Question from ${author.trim()}`
              : `Portfolio Feedback from ${author.trim()}`),
          message: data.text || message.trim(),
        });
        if (!relayed.ok) {
          setError(
            relayed.error ||
              "Could not deliver your message right now. Please try again."
          );
          return;
        }
        if (relayed.needsActivation) {
          setActivationNote(
            "One-time setup: ask Swechchha to click 'Activate Form' in the confirmation email sent to swechchhapersonal@gmail.com."
          );
        }
      }

      setSentTo(cleanEmail);
      setAuthor("");
      setEmail("");
      setRole("");
      setMessage("");
      setRating(5);
    } catch {
      setError("Network error while sending. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-base text-white placeholder:text-white/40 transition-colors focus:border-cyber-yellow focus:outline-none";

  return (
    <section
      id="community"
      className="section-scrim relative z-20 px-6 py-28 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl lg:pr-44">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-yellow">
          07 · Questions &amp; Feedback
        </p>

        <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
          Ask privately or share{" "}
          <span className="text-yg-gradient">your feedback</span>.
        </h2>
        <p className="mt-3 max-w-xl text-sm text-ink-secondary sm:text-base">
          Your questions and feedback are sent{" "}
          <span className="font-semibold text-white">privately to my email</span>{" "}
          with your verified reply address — never published on this page.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Private Email Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-5">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setMode("question");
                  setSentTo(null);
                  setError("");
                }}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                  mode === "question"
                    ? "bg-cyber-yellow text-[#060907]"
                    : "border border-white/20 text-ink-secondary hover:text-white"
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                Ask Question
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("feedback");
                  setSentTo(null);
                  setError("");
                }}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                  mode === "feedback"
                    ? "bg-cyber-green text-[#060907]"
                    : "border border-white/20 text-ink-secondary hover:text-white"
                }`}
              >
                <Star className="h-4 w-4" />
                Give Feedback
              </button>
            </div>

            {sentTo ? (
              <div className="space-y-4 py-8">
                <CheckCircle2 className="h-8 w-8 text-cyber-green" />
                <h3 className="font-display text-2xl font-bold text-white">
                  {mode === "question" ? "Question sent privately!" : "Feedback sent privately!"}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Delivered directly to Swechchha&apos;s inbox with{" "}
                  <span className="font-semibold text-white">{sentTo}</span> as
                  the reply address so she can respond straight to you.
                </p>
                {activationNote && (
                  <p className="text-xs text-cyber-yellow">{activationNote}</p>
                )}
                <button
                  type="button"
                  onClick={() => setSentTo(null)}
                  className="border-b-2 border-cyber-yellow pb-1 text-sm font-bold text-cyber-yellow"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div>
                  <label
                    htmlFor="qaAuthor"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Your Name *
                  </label>
                  <input
                    id="qaAuthor"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g., Rohan / Hiring Manager"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="qaEmail"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Your Email (For Reply) *
                  </label>
                  <input
                    id="qaEmail"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                      if (suggestion) setSuggestion(null);
                    }}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                  {liveEmailCheck && liveEmailCheck.valid && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-cyber-green">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Email format looks good
                    </p>
                  )}
                  {liveEmailCheck && !liveEmailCheck.valid && !error && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-cyber-yellow">
                      <span>{liveEmailCheck.error}</span>
                      {liveEmailCheck.suggestion && (
                        <button
                          type="button"
                          onClick={() => setEmail(liveEmailCheck.suggestion || "")}
                          className="underline decoration-cyber-yellow underline-offset-2 hover:text-white"
                        >
                          Use {liveEmailCheck.suggestion}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="qaRole"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Role or Company (Optional)
                  </label>
                  <input
                    id="qaRole"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g., Frontend Lead, Founder"
                    className={inputClass}
                  />
                </div>

                {mode === "feedback" && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                      Rating
                    </p>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          aria-label={`Rate ${star} out of 5`}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= rating
                                ? "fill-cyber-yellow text-cyber-yellow"
                                : "text-white/25"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="qaMessage"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    {mode === "question" ? "Your Question *" : "Your Feedback *"}
                  </label>
                  <textarea
                    id="qaMessage"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      mode === "question"
                        ? "Ask about a project, tech stack, AI/RAG experience, or availability..."
                        : "Share what you liked or what could be improved..."
                    }
                    className={inputClass}
                  />
                </div>

                {error && (
                  <div className="flex flex-wrap items-start gap-2 text-sm text-cyber-yellow">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                    {suggestion && (
                      <button
                        type="button"
                        onClick={() => {
                          setEmail(suggestion);
                          setSuggestion(null);
                          setError("");
                        }}
                        className="underline decoration-cyber-yellow underline-offset-2 hover:text-white"
                      >
                        Use {suggestion}
                      </button>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-[#060907] transition-all hover:-translate-y-0.5 disabled:opacity-60 ${
                      mode === "question"
                        ? "bg-cyber-yellow hover:bg-cyber-green"
                        : "bg-cyber-green hover:bg-cyber-yellow"
                    }`}
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {mode === "question" ? "Send Question" : "Send Feedback"}
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                    <Lock className="h-3.5 w-3.5 text-cyber-green" />
                    Private — email only
                  </span>
                </div>
              </>
            )}
          </form>

          {/* Right: Read-only Frequently Asked Questions */}
          <div className="lg:col-span-7">
            <div className="mb-6 border-b border-white/15 pb-3 text-xs font-bold uppercase tracking-[0.14em] text-cyber-green">
              Frequently Asked Questions
            </div>

            <div className="divide-y divide-white/15">
              {PINNED_FAQS.map((item) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35 }}
                  className="py-6"
                >
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.question}
                  </h3>
                  <div className="mt-3 border-l-2 border-cyber-green/50 pl-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-cyber-green">
                      <CornerDownRight className="h-3.5 w-3.5" />
                      Swechchha Sahu
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                      {item.answer}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
