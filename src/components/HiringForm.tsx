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
import { hiringSchema, type HiringFormValues } from "@/lib/validations";
import { PROFILE } from "@/data/profile";

interface FallbackData {
  mailtoUrl: string;
  text: string;
  toEmail: string;
}

export function HiringForm() {
  const [status, setStatus] = useState<"idle" | "success" | "fallback" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fallback, setFallback] = useState<FallbackData | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HiringFormValues>({
    resolver: zodResolver(hiringSchema),
    defaultValues: {
      type: "hiring",
      employmentType: "Full-Time",
      workArrangement: "Remote",
      website: "",
    },
  });

  const onSubmit = async (values: HiringFormValues) => {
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
        setFeedback(data?.error || `Could not send right now. Please email ${PROFILE.email}.`);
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
      setFeedback("Opportunity details sent to Swechchha. Expect a prompt reply.");
      reset({
        type: "hiring",
        employmentType: "Full-Time",
        workArrangement: "Remote",
        recruiterName: "",
        companyName: "",
        workEmail: "",
        jobTitle: "",
        location: "",
        additionalInfo: "",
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
    "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-base text-white placeholder:text-white/40 transition-colors focus:border-cyber-yellow focus:outline-none";
  const labelClass =
    "block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary";

  if (status === "success") {
    return (
      <div className="py-10">
        <CheckCircle2 className="h-8 w-8 text-cyber-green" />
        <h4 className="mt-4 font-display text-3xl font-bold text-white">Opportunity received.</h4>
        <p className="mt-2 text-base text-ink-secondary">{feedback}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 border-b-2 border-cyber-yellow pb-1 text-sm font-bold text-cyber-yellow"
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
          <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-cyber-yellow" />
          <div>
            <h4 className="font-display text-2xl font-bold text-white">
              Inquiry Ready to Send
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
            className="inline-flex items-center gap-2 rounded-full bg-cyber-yellow px-6 py-3 text-sm font-bold text-[#060907] hover:bg-cyber-green"
          >
            <Mail className="h-4 w-4" />
            Open in Email App
          </a>
          <button
            type="button"
            onClick={copyDetails}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-cyber-yellow"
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
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("website")} />

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="recruiterName" className={labelClass}>Recruiter Name *</label>
          <input id="recruiterName" placeholder="Alex Sharma" className={inputClass} {...register("recruiterName")} />
          {errors.recruiterName && <p className="mt-1 text-xs text-cyber-yellow">{errors.recruiterName.message}</p>}
        </div>
        <div>
          <label htmlFor="companyName" className={labelClass}>Company Name *</label>
          <input id="companyName" placeholder="Acme Technologies" className={inputClass} {...register("companyName")} />
          {errors.companyName && <p className="mt-1 text-xs text-cyber-yellow">{errors.companyName.message}</p>}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="workEmail" className={labelClass}>Work Email *</label>
          <input id="workEmail" type="email" placeholder="alex@company.com" className={inputClass} {...register("workEmail")} />
          {errors.workEmail && <p className="mt-1 text-xs text-cyber-yellow">{errors.workEmail.message}</p>}
        </div>
        <div>
          <label htmlFor="jobTitle" className={labelClass}>Job Title *</label>
          <input id="jobTitle" placeholder="Full-Stack Software Engineer" className={inputClass} {...register("jobTitle")} />
          {errors.jobTitle && <p className="mt-1 text-xs text-cyber-yellow">{errors.jobTitle.message}</p>}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-3">
        <div>
          <label htmlFor="employmentType" className={labelClass}>Employment Type *</label>
          <select id="employmentType" className={`${inputClass} bg-[#060907]`} {...register("employmentType")}>
            <option value="Full-Time">Full-Time</option>
            <option value="Contract-to-Hire">Contract-to-Hire</option>
            <option value="Internship / Graduate">Internship / Graduate</option>
          </select>
        </div>
        <div>
          <label htmlFor="workArrangement" className={labelClass}>Arrangement *</label>
          <select id="workArrangement" className={`${inputClass} bg-[#060907]`} {...register("workArrangement")}>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>
        <div>
          <label htmlFor="hiringLocation" className={labelClass}>Location *</label>
          <input id="hiringLocation" placeholder="Bengaluru / Remote" className={inputClass} {...register("location")} />
          {errors.location && <p className="mt-1 text-xs text-cyber-yellow">{errors.location.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="additionalInfo" className={labelClass}>Additional Information</label>
        <textarea id="additionalInfo" rows={2} placeholder="Team focus, stack, or interview notes..." className={inputClass} {...register("additionalInfo")} />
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
        className="inline-flex items-center gap-2 rounded-full bg-cyber-yellow px-8 py-3.5 text-sm font-bold text-[#060907] shadow-lg shadow-cyber-yellow/25 transition-all hover:-translate-y-0.5 hover:bg-cyber-green disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>Discuss an Opportunity</span>
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}
