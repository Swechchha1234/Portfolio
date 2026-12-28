"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Star,
  ThumbsUp,
  Send,
  Loader2,
  CheckCircle2,
  CornerDownRight,
} from "lucide-react";
import { sendViaDirectEmailRelay } from "@/lib/directEmail";

interface ReplyItem {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

interface CommunityEntry {
  id: string;
  kind: "question" | "feedback";
  author: string;
  role?: string;
  rating?: number;
  message: string;
  createdAt: string;
  votes: number;
  replies: ReplyItem[];
}

const STORAGE_KEY = "swechchha_portfolio_community_v1";

// Honest portfolio FAQ answered directly by Swechchha (no fake user reviews!)
const STARTER_FAQS: CommunityEntry[] = [
  {
    id: "faq-availability",
    kind: "question",
    author: "Visitor FAQ",
    message: "Are you currently open to full-time roles or freelance work?",
    createdAt: "Pinned",
    votes: 0,
    replies: [
      {
        id: "r1",
        author: "Swechchha Sahu",
        message:
          "Yes! I am open to both full-time software engineering opportunities (React, Next.js, Node.js, full-stack, and AI-enabled products) as well as freelance web, API, and chatbot/RAG projects.",
        createdAt: "Author",
      },
    ],
  },
  {
    id: "faq-stack",
    kind: "question",
    author: "Visitor FAQ",
    message: "What technologies do you specialize in for client projects?",
    createdAt: "Pinned",
    votes: 0,
    replies: [
      {
        id: "r2",
        author: "Swechchha Sahu",
        message:
          "I primarily ship with React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, REST/GraphQL APIs, Strapi CMS, Stripe, and AWS EC2 — and I'm actively building AI integrations using Python, FastAPI, LLMs, and RAG.",
        createdAt: "Author",
      },
    ],
  },
  {
    id: "faq-hire",
    kind: "question",
    author: "Visitor FAQ",
    message: "How quickly do you respond to project or hiring inquiries?",
    createdAt: "Pinned",
    votes: 0,
    replies: [
      {
        id: "r3",
        author: "Swechchha Sahu",
        message:
          "Usually within 24 hours. Use either inquiry form in the Contact section below or email sahuswechchha482@gmail.com directly.",
        createdAt: "Author",
      },
    ],
  },
];

export function CommunityQA() {
  const [entries, setEntries] = useState<CommunityEntry[]>(STARTER_FAQS);
  const [mode, setMode] = useState<"question" | "feedback">("question");
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyAuthor, setReplyAuthor] = useState("");
  const [replyText, setReplyText] = useState("");
  const [filter, setFilter] = useState<"all" | "question" | "feedback">("all");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as CommunityEntry[];
        if (Array.isArray(saved) && saved.length > 0) {
          setEntries([...saved, ...STARTER_FAQS]);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const persistUserEntries = (all: CommunityEntry[]) => {
    try {
      const userOnly = all.filter((item) => !item.id.startsWith("faq-"));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userOnly));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (author.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (message.trim().length < 5) {
      setError("Please write at least 5 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: mode,
          author: author.trim(),
          role: role.trim(),
          rating: mode === "feedback" ? rating : undefined,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not post right now.");
        return;
      }

      let activationNote = "";
      let relayFailed = false;
      if (data.relay === "formsubmit" && data.toEmail) {
        const relayed = await sendViaDirectEmailRelay({
          toEmail: data.toEmail,
          subject:
            data.subject ||
            (mode === "question"
              ? `New Portfolio Question from ${author.trim()}`
              : `New Portfolio Feedback from ${author.trim()}`),
          message: data.text || message.trim(),
        });
        if (!relayed.ok) {
          relayFailed = true;
        } else if (relayed.needsActivation) {
          activationNote =
            " One-time setup: ask Swechchha to click 'Activate Form' in the confirmation email sent to swechchhapersonal@gmail.com.";
        }
      }

      const newEntry: CommunityEntry = data.entry;
      const updated = [newEntry, ...entries];
      setEntries(updated);
      persistUserEntries(updated);

      setAuthor("");
      setRole("");
      setMessage("");
      setRating(5);
      if (relayFailed) {
        setNotice(
          mode === "question"
            ? "Question saved below, but direct email delivery failed. Please try again or use the Contact section."
            : "Feedback saved below, but direct email delivery failed. Please try again or use the Contact section."
        );
      } else {
        setNotice(
          mode === "question"
            ? `Question sent straight to Swechchha's inbox and posted below!${activationNote}`
            : `Thank you! Your feedback was sent straight to Swechchha's inbox and posted below.${activationNote}`
        );
      }
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const upvote = (id: string) => {
    const updated = entries.map((item) =>
      item.id === id ? { ...item, votes: item.votes + 1 } : item
    );
    setEntries(updated);
    persistUserEntries(updated);
  };

  const submitReply = (parentId: string) => {
    if (replyText.trim().length < 2) return;
    const updated = entries.map((item) =>
      item.id === parentId
        ? {
            ...item,
            replies: [
              ...item.replies,
              {
                id: `rep_${Date.now()}`,
                author: replyAuthor.trim() || "Visitor",
                message: replyText.trim(),
                createdAt: new Date().toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                }),
              },
            ],
          }
        : item
    );
    setEntries(updated);
    persistUserEntries(updated);
    setReplyAuthor("");
    setReplyText("");
    setReplyingTo(null);
  };

  const visible =
    filter === "all" ? entries : entries.filter((item) => item.kind === filter);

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
          Ask a question or share{" "}
          <span className="text-yg-gradient">your feedback</span>.
        </h2>
        <p className="mt-3 max-w-xl text-sm text-ink-secondary sm:text-base">
          Have a quick question about my work, tech stack, or availability — or
          want to share thoughts on this portfolio? Leave a note below.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Submission Form */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-5">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setMode("question")}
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
                onClick={() => setMode("feedback")}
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

            <div>
              <label htmlFor="qaAuthor" className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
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
              <label htmlFor="qaRole" className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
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
              <label htmlFor="qaMessage" className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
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

            {error && <p className="text-sm text-cyber-yellow">{error}</p>}
            {notice && (
              <p className="flex items-start gap-2 text-sm text-cyber-green">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{notice}</span>
              </p>
            )}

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
              {mode === "question" ? "Post Question" : "Submit Feedback"}
            </button>
          </form>

          {/* Right: Q&A & Feedback Feed */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-5 border-b border-white/15 pb-3 text-xs font-bold uppercase tracking-[0.14em]">
              {(["all", "question", "feedback"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`transition-colors ${
                    filter === f ? "text-cyber-yellow" : "text-ink-muted hover:text-white"
                  }`}
                >
                  {f === "all" ? "All" : f === "question" ? "Questions" : "Feedback"}
                </button>
              ))}
            </div>

            <div className="divide-y divide-white/15">
              {visible.map((item) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35 }}
                  className="py-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-sm font-bold text-white">
                        {item.author}
                      </span>
                      {item.role && (
                        <span className="text-xs text-ink-muted">· {item.role}</span>
                      )}
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          item.kind === "feedback"
                            ? "bg-cyber-green/15 text-cyber-green"
                            : "bg-cyber-yellow/15 text-cyber-yellow"
                        }`}
                      >
                        {item.kind}
                      </span>
                    </div>

                    {item.rating && (
                      <div className="flex items-center gap-0.5" aria-label={`${item.rating} stars`}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= (item.rating ?? 0)
                                ? "fill-cyber-yellow text-cyber-yellow"
                                : "text-white/20"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    {item.message}
                  </p>

                  {/* Replies */}
                  {item.replies.length > 0 && (
                    <div className="mt-4 space-y-3 border-l-2 border-cyber-green/50 pl-4">
                      {item.replies.map((rep) => (
                        <div key={rep.id}>
                          <p className="flex items-center gap-1.5 text-xs font-bold text-cyber-green">
                            <CornerDownRight className="h-3.5 w-3.5" />
                            {rep.author}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-white/90">
                            {rep.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-4 flex items-center gap-5 text-xs font-semibold text-ink-muted">
                    <button
                      type="button"
                      onClick={() => upvote(item.id)}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-cyber-yellow"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      Helpful{item.votes > 0 ? ` (${item.votes})` : ""}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setReplyingTo(replyingTo === item.id ? null : item.id)
                      }
                      className="transition-colors hover:text-cyber-green"
                    >
                      {replyingTo === item.id ? "Cancel Reply" : "Reply"}
                    </button>
                  </div>

                  {replyingTo === item.id && (
                    <div className="mt-4 space-y-3 border-l-2 border-cyber-yellow/50 pl-4">
                      <input
                        placeholder="Your name (optional)"
                        value={replyAuthor}
                        onChange={(e) => setReplyAuthor(e.target.value)}
                        className="w-full border-0 border-b border-white/20 bg-transparent py-2 text-sm text-white placeholder:text-white/40 focus:border-cyber-yellow focus:outline-none"
                      />
                      <div className="flex gap-3">
                        <input
                          placeholder="Write a reply or answer..."
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          className="flex-1 border-0 border-b border-white/20 bg-transparent py-2 text-sm text-white placeholder:text-white/40 focus:border-cyber-green focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => submitReply(item.id)}
                          className="rounded-full bg-cyber-yellow px-4 py-1.5 text-xs font-bold text-[#060907] hover:bg-cyber-green"
                        >
                          Post
                        </button>
                      </div>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
