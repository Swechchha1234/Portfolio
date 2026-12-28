"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  AlertCircle,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import {
  CURRENCIES,
  PROJECT_TYPES,
  freelanceSchema,
  type FreelanceFormValues,
} from "@/lib/validations";
import { PROFILE } from "@/data/profile";

interface FallbackData {
  mailtoUrl: string;
  text: string;
  toEmail: string;
}

export function FreelanceForm() {
  const [status, setStatus] = useState<"idle" | "success" | "fallback" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fallback, setFallback] = useState<FallbackData | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FreelanceFormValues>({
    resolver: zodResolver(freelanceSchema),
    defaultValues: {
      type: "freelance",
      projectType: "Full-Stack Application",
      budgetCurrency: "INR",
      customCurrency: "",
      estimatedBudget: "",
      website: "",
    },
  });

  const selectedCurrency = watch("budgetCurrency");
  const placeholderByCurrency: Record<FreelanceFormValues["budgetCurrency"], string> = {
    INR: "e.g., 40,000 – 1,20,000",
    USD: "e.g., 1,000 – 3,500",
    EUR: "e.g., 900 – 3,000",
    GBP: "e.g., 800 – 2,500",
    AUD: "e.g., 1,500 – 4,500",
    OTHER: "e.g., 2,000 CAD or flexible",
  };

  const onSubmit = async (values: FreelanceFormValues) => {
    setStatus("idle");
    setFeedback("");
    setFallback(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data?.error || `Could not send right now. Please email ${PROFILE.email}.`
        );
        return;
      }

      if (data.fallback === "mailto" && data.mailtoUrl) {
        setStatus("fallback");
        setFeedback(data.message);
        setFallback({
          mailtoUrl: data.mailtoUrl,
          text: data.text,
          toEmail: data.toEmail || PROFILE.email,
        });
        return;
      }

      setStatus("success");
      setFeedback("Project inquiry received. Swechchha will reply shortly.");
      reset({
        type: "freelance",
        projectType: "Full-Stack Application",
        clientName: "",
        email: "",
        businessName: "",
        requiredServices: "",
        projectDescription: "",
        budgetCurrency: "INR",
        customCurrency: "",
        estimatedBudget: "",
        expectedTimeline: "",
        additionalRequirements: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedback(`Network error. Reach out directly at ${PROFILE.email}.`);
    }
  };

  const copyDetails = async () => {
    if (!fallback) return;
    await navigator.clipboard.writeText(fallback.text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const inputClass =
    "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-base text-white placeholder:text-white/40 transition-colors focus:border-cyber-green focus:outline-none";
  const labelClass =
    "block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary";

  if (status === "success") {
    return (
      <div className="py-10">
        <CheckCircle2 className="h-8 w-8 text-cyber-green" />
        <h4 className="mt-4 font-display text-3xl font-bold text-white">
          Project inquiry sent.
        </h4>
        <p className="mt-2 text-base text-ink-secondary">{feedback}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 border-b-2 border-cyber-green pb-1 text-sm font-bold text-cyber-green"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  if (status === "fallback" && fallback) {
    return (
      <div className="space-y-5 py-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-cyber-green" />
          <div>
            <h4 className="font-display text-2xl font-bold text-white">
              Project Inquiry Ready to Send
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
              {feedback}
            </p>
          </div>
        </div>

        <pre className="max-h-52 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/15 bg-black/50 p-4 text-xs leading-relaxed text-ink-secondary">
          {fallback.text}
        </pre>

        <div className="flex flex-wrap gap-3">
          <a
            href={fallback.mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full bg-cyber-green px-6 py-3 text-sm font-bold text-[#060907] hover:bg-cyber-yellow"
          >
            <Mail className="h-4 w-4" />
            Open in Email App
          </a>
          <button
            type="button"
            onClick={copyDetails}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-cyber-green"
          >
            {copied ? <Check className="h-4 w-4 text-cyber-green" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied!" : "Copy Details"}
          </button>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-4 py-3 text-sm font-medium text-ink-muted hover:text-white"
          >
            Edit Form
          </button>
        </div>

        <p className="text-xs text-ink-muted">
          To send automatically without opening an email app, add{" "}
          <code className="text-cyber-yellow">RESEND_API_KEY</code> in{" "}
          <code>.env.local</code> (or Vercel Environment Variables).
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      <input type="hidden" {...register("type")} />
      <input type="hidden" {...register("budgetCurrency")} />
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register("website")}
      />

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="clientName" className={labelClass}>
            Your Name *
          </label>
          <input id="clientName" placeholder="Priya Mehta" className={inputClass} {...register("clientName")} />
          {errors.clientName && <p className="mt-1 text-xs text-cyber-yellow">{errors.clientName.message}</p>}
        </div>
        <div>
          <label htmlFor="clientEmail" className={labelClass}>
            Email *
          </label>
          <input id="clientEmail" type="email" placeholder="priya@brand.com" className={inputClass} {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-cyber-yellow">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="businessName" className={labelClass}>
            Company (Optional)
          </label>
          <input id="businessName" placeholder="Startup / business" className={inputClass} {...register("businessName")} />
        </div>
        <div>
          <label htmlFor="projectType" className={labelClass}>
            Project Type *
          </label>
          <select id="projectType" className={`${inputClass} bg-[#060907]`} {...register("projectType")}>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="requiredServices" className={labelClass}>
          Required Services *
        </label>
        <input id="requiredServices" placeholder="Next.js frontend, REST APIs, AI chatbot, RAG..." className={inputClass} {...register("requiredServices")} />
        {errors.requiredServices && <p className="mt-1 text-xs text-cyber-yellow">{errors.requiredServices.message}</p>}
      </div>

      <div>
        <label htmlFor="projectDescription" className={labelClass}>
          Project Description *
        </label>
        <textarea id="projectDescription" rows={2} placeholder="Goals, scope, and core features..." className={inputClass} {...register("projectDescription")} />
        {errors.projectDescription && <p className="mt-1 text-xs text-cyber-yellow">{errors.projectDescription.message}</p>}
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="estimatedBudget" className={labelClass}>
            Estimated Budget *
          </label>
          <div role="radiogroup" aria-label="Select currency" className="flex flex-wrap gap-2">
            {CURRENCIES.map((cur) => {
              const active = selectedCurrency === cur.code;
              return (
                <button
                  key={cur.code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setValue("budgetCurrency", cur.code)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    active
                      ? "bg-cyber-yellow text-[#060907]"
                      : "bg-white/[0.06] text-ink-secondary hover:bg-white/[0.14] hover:text-white"
                  }`}
                >
                  {cur.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {selectedCurrency === "OTHER" && (
            <div>
              <input
                aria-label="Specify currency"
                placeholder="Specify currency (e.g., CAD, SGD, AED)"
                className={inputClass}
                {...register("customCurrency")}
              />
            </div>
          )}

          <div className={selectedCurrency === "OTHER" ? "" : "sm:col-span-2"}>
            <div className="flex items-center gap-2 border-b border-white/25 transition-colors focus-within:border-cyber-green">
              {selectedCurrency !== "OTHER" && (
                <span className="font-display text-base font-bold text-cyber-yellow">
                  {CURRENCIES.find((c) => c.code === selectedCurrency)?.symbol}
                </span>
              )}
              <input
                id="estimatedBudget"
                type="text"
                placeholder={placeholderByCurrency[selectedCurrency]}
                className="w-full border-0 bg-transparent px-0 py-3 text-base text-white placeholder:text-white/40 focus:outline-none"
                {...register("estimatedBudget")}
              />
            </div>
            {errors.estimatedBudget && <p className="mt-1 text-xs text-cyber-yellow">{errors.estimatedBudget.message}</p>}
          </div>
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="expectedTimeline" className={labelClass}>
            Expected Timeline *
          </label>
          <input id="expectedTimeline" type="text" placeholder="e.g., 4–6 weeks, 2 months, or flexible" className={inputClass} {...register("expectedTimeline")} />
          {errors.expectedTimeline && <p className="mt-1 text-xs text-cyber-yellow">{errors.expectedTimeline.message}</p>}
        </div>
        <div>
          <label htmlFor="additionalRequirements" className={labelClass}>
            Additional Notes
          </label>
          <input id="additionalRequirements" placeholder="Reference links or requirements..." className={inputClass} {...register("additionalRequirements")} />
        </div>
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2 text-sm text-cyber-yellow">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 rounded-full bg-cyber-green px-8 py-3.5 text-sm font-bold text-[#060907] shadow-lg shadow-cyber-green/25 transition-all hover:-translate-y-0.5 hover:bg-cyber-yellow disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>Send Project Inquiry</span>
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}
