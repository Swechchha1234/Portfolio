"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import {
  PROJECT_TYPES,
  freelanceSchema,
  type FreelanceFormValues,
} from "@/lib/validations";
import { PROFILE } from "@/data/profile";

export function FreelanceForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FreelanceFormValues>({
    resolver: zodResolver(freelanceSchema),
    defaultValues: {
      type: "freelance",
      projectType: "Full-Stack Application",
      website: "",
    },
  });

  const onSubmit = async (values: FreelanceFormValues) => {
    setStatus("idle");
    setFeedback("");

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
          data?.error ||
            `Could not send right now. Please email ${PROFILE.email} directly.`
        );
        return;
      }

      setStatus("success");
      setFeedback(
        "Project inquiry received! Swechchha will review your scope and get back to you shortly."
      );
      reset({
        type: "freelance",
        projectType: "Full-Stack Application",
        clientName: "",
        email: "",
        businessName: "",
        requiredServices: "",
        projectDescription: "",
        estimatedBudget: "",
        expectedTimeline: "",
        additionalRequirements: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending. You can also reach out directly at ${PROFILE.email}.`
      );
    }
  };

  const fieldClass =
    "w-full rounded-xl border border-charcoal/15 bg-cream px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/70 transition-colors focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20";
  const labelClass =
    "mb-1.5 block text-xs font-semibold tracking-wide text-charcoal-soft";

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-terracotta/25 bg-cream p-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h4 className="mt-4 font-serif text-2xl font-semibold text-charcoal">
          Project Inquiry Sent
        </h4>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-charcoal-soft">
          {feedback}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-charcoal/20 px-5 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <input type="hidden" {...register("type")} />
      {/* Anti-spam honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register("website")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="clientName" className={labelClass}>
            Your Name *
          </label>
          <input
            id="clientName"
            type="text"
            placeholder="Priya Mehta"
            className={fieldClass}
            {...register("clientName")}
          />
          {errors.clientName && (
            <p className="mt-1 text-xs text-terracotta">{errors.clientName.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="clientEmail" className={labelClass}>
            Email *
          </label>
          <input
            id="clientEmail"
            type="email"
            placeholder="priya@brand.com"
            className={fieldClass}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-terracotta">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="businessName" className={labelClass}>
            Company / Business (Optional)
          </label>
          <input
            id="businessName"
            type="text"
            placeholder="Studio / Startup name"
            className={fieldClass}
            {...register("businessName")}
          />
        </div>
        <div>
          <label htmlFor="projectType" className={labelClass}>
            Project Type *
          </label>
          <select id="projectType" className={fieldClass} {...register("projectType")}>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="requiredServices" className={labelClass}>
          Required Services *
        </label>
        <input
          id="requiredServices"
          type="text"
          placeholder="e.g., Next.js frontend, REST APIs, Stripe checkout, AI chatbot"
          className={fieldClass}
          {...register("requiredServices")}
        />
        {errors.requiredServices && (
          <p className="mt-1 text-xs text-terracotta">{errors.requiredServices.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="projectDescription" className={labelClass}>
          Project Description *
        </label>
        <textarea
          id="projectDescription"
          rows={3}
          placeholder="Tell me about the goals, target users, and key features you need..."
          className={fieldClass}
          {...register("projectDescription")}
        />
        {errors.projectDescription && (
          <p className="mt-1 text-xs text-terracotta">{errors.projectDescription.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="estimatedBudget" className={labelClass}>
            Estimated Budget *
          </label>
          <select id="estimatedBudget" className={fieldClass} {...register("estimatedBudget")}>
            <option value="">Select range</option>
            <option value="Under $1,000 / ₹80k">Under $1,000 / ₹80k</option>
            <option value="$1,000 – $3,000 / ₹80k – ₹2.5L">$1,000 – $3,000 / ₹80k – ₹2.5L</option>
            <option value="$3,000 – $7,000 / ₹2.5L – ₹6L">$3,000 – $7,000 / ₹2.5L – ₹6L</option>
            <option value="$7,000+ / ₹6L+">$7,000+ / ₹6L+</option>
            <option value="Let's discuss">Let&apos;s discuss</option>
          </select>
          {errors.estimatedBudget && (
            <p className="mt-1 text-xs text-terracotta">{errors.estimatedBudget.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="expectedTimeline" className={labelClass}>
            Expected Timeline *
          </label>
          <select id="expectedTimeline" className={fieldClass} {...register("expectedTimeline")}>
            <option value="">Select timeline</option>
            <option value="ASAP (2–4 weeks)">ASAP (2–4 weeks)</option>
            <option value="1–2 months">1–2 months</option>
            <option value="2–3 months">2–3 months</option>
            <option value="Flexible">Flexible</option>
          </select>
          {errors.expectedTimeline && (
            <p className="mt-1 text-xs text-terracotta">{errors.expectedTimeline.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="additionalRequirements" className={labelClass}>
          Additional Requirements
        </label>
        <input
          id="additionalRequirements"
          type="text"
          placeholder="Links, design references, hosting preferences..."
          className={fieldClass}
          {...register("additionalRequirements")}
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2 rounded-xl border border-terracotta/30 bg-peach/35 p-3 text-xs text-charcoal">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Project Inquiry
          </>
        )}
      </button>
    </form>
  );
}
