"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, ArrowUpRight, AlertCircle } from "lucide-react";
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
      setFeedback(`Network error. Reach out directly at ${PROFILE.email}.`);
    }
  };

  const inputClass =
    "w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-red-accent focus:outline-none";
  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted";

  if (status === "success") {
    return (
      <div className="py-10">
        <CheckCircle2 className="h-8 w-8 text-green-accent" />
        <h4 className="mt-4 font-display text-3xl font-bold text-white">
          Project inquiry sent.
        </h4>
        <p className="mt-2 text-sm text-ink-secondary">{feedback}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 border-b border-green-accent pb-1 font-mono text-xs uppercase tracking-[0.16em] text-green-accent"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      <input type="hidden" {...register("type")} />
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("website")} />

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="clientName" className={labelClass}>Your Name *</label>
          <input id="clientName" placeholder="Priya Mehta" className={inputClass} {...register("clientName")} />
          {errors.clientName && <p className="mt-1 text-xs text-red-accent">{errors.clientName.message}</p>}
        </div>
        <div>
          <label htmlFor="clientEmail" className={labelClass}>Email *</label>
          <input id="clientEmail" type="email" placeholder="priya@brand.com" className={inputClass} {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-red-accent">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="businessName" className={labelClass}>Company (Optional)</label>
          <input id="businessName" placeholder="Startup / business" className={inputClass} {...register("businessName")} />
        </div>
        <div>
          <label htmlFor="projectType" className={labelClass}>Project Type *</label>
          <select id="projectType" className={`${inputClass} bg-[#050505]`} {...register("projectType")}>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="requiredServices" className={labelClass}>Required Services *</label>
        <input id="requiredServices" placeholder="Next.js frontend, REST APIs, AI chatbot, RAG..." className={inputClass} {...register("requiredServices")} />
        {errors.requiredServices && <p className="mt-1 text-xs text-red-accent">{errors.requiredServices.message}</p>}
      </div>

      <div>
        <label htmlFor="projectDescription" className={labelClass}>Project Description *</label>
        <textarea id="projectDescription" rows={2} placeholder="Goals, scope, and core features..." className={inputClass} {...register("projectDescription")} />
        {errors.projectDescription && <p className="mt-1 text-xs text-red-accent">{errors.projectDescription.message}</p>}
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="estimatedBudget" className={labelClass}>Estimated Budget *</label>
          <select id="estimatedBudget" className={`${inputClass} bg-[#050505]`} {...register("estimatedBudget")}>
            <option value="">Select range</option>
            <option value="Under $1,000 / ₹80k">Under $1,000 / ₹80k</option>
            <option value="$1,000 – $3,000 / ₹80k – ₹2.5L">$1,000 – $3,000 / ₹80k – ₹2.5L</option>
            <option value="$3,000 – $7,000 / ₹2.5L – ₹6L">$3,000 – $7,000 / ₹2.5L – ₹6L</option>
            <option value="$7,000+ / ₹6L+">$7,000+ / ₹6L+</option>
            <option value="Let's discuss">Let&apos;s discuss</option>
          </select>
          {errors.estimatedBudget && <p className="mt-1 text-xs text-red-accent">{errors.estimatedBudget.message}</p>}
        </div>
        <div>
          <label htmlFor="expectedTimeline" className={labelClass}>Expected Timeline *</label>
          <select id="expectedTimeline" className={`${inputClass} bg-[#050505]`} {...register("expectedTimeline")}>
            <option value="">Select timeline</option>
            <option value="ASAP (2–4 weeks)">ASAP (2–4 weeks)</option>
            <option value="1–2 months">1–2 months</option>
            <option value="2–3 months">2–3 months</option>
            <option value="Flexible">Flexible</option>
          </select>
          {errors.expectedTimeline && <p className="mt-1 text-xs text-red-accent">{errors.expectedTimeline.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="additionalRequirements" className={labelClass}>Additional Notes</label>
        <input id="additionalRequirements" placeholder="Reference links or requirements..." className={inputClass} {...register("additionalRequirements")} />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2 text-xs text-red-accent">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="group inline-flex items-center gap-2 border-b-2 border-red-accent pb-2 font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-red-accent disabled:opacity-50"
      >
        {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        <span>Send Project Inquiry</span>
        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </form>
  );
}
