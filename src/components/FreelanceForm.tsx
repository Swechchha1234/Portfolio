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
      setFeedback("Project inquiry received. Swechchha will reply shortly.");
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
        `Network error while sending. You can also reach out at ${PROFILE.email}.`
      );
    }
  };

  const fieldClass =
    "w-full rounded-lg border border-white/12 bg-bg px-3.5 py-2.5 text-sm text-cream placeholder:text-text-muted/65 transition-colors focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember";
  const labelClass =
    "mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-text-secondary";

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-ember/30 bg-bg p-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ember/35 bg-ember/15 text-ember-bright">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h4 className="mt-4 font-display text-2xl font-semibold text-cream">
          Project Inquiry Sent
        </h4>
        <p className="mt-2 max-w-sm text-sm text-text-secondary">{feedback}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-lg border border-white/15 px-5 py-2 font-mono text-xs text-cream hover:border-ember"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <input type="hidden" {...register("type")} />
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
            <p className="mt-1 text-xs text-ember-bright">{errors.clientName.message}</p>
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
            <p className="mt-1 text-xs text-ember-bright">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="businessName" className={labelClass}>
            Company (Optional)
          </label>
          <input
            id="businessName"
            type="text"
            placeholder="Startup or studio"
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
          <p className="mt-1 text-xs text-ember-bright">{errors.requiredServices.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="projectDescription" className={labelClass}>
          Project Description *
        </label>
        <textarea
          id="projectDescription"
          rows={3}
          placeholder="Goals, core features, and technical requirements..."
          className={fieldClass}
          {...register("projectDescription")}
        />
        {errors.projectDescription && (
          <p className="mt-1 text-xs text-ember-bright">{errors.projectDescription.message}</p>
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
            <p className="mt-1 text-xs text-ember-bright">{errors.estimatedBudget.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="expectedTimeline" className={labelClass}>
            Timeline *
          </label>
          <select id="expectedTimeline" className={fieldClass} {...register("expectedTimeline")}>
            <option value="">Select timeline</option>
            <option value="ASAP (2–4 weeks)">ASAP (2–4 weeks)</option>
            <option value="1–2 months">1–2 months</option>
            <option value="2–3 months">2–3 months</option>
            <option value="Flexible">Flexible</option>
          </select>
          {errors.expectedTimeline && (
            <p className="mt-1 text-xs text-ember-bright">{errors.expectedTimeline.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="additionalRequirements" className={labelClass}>
          Additional Notes
        </label>
        <input
          id="additionalRequirements"
          type="text"
          placeholder="Reference links, hosting preferences..."
          className={fieldClass}
          {...register("additionalRequirements")}
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2 rounded-lg border border-ember/35 bg-ember/10 p-3 text-xs text-cream">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ember-bright" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ember px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(226,91,56,0.75)] transition-all hover:bg-ember-bright disabled:opacity-60"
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
