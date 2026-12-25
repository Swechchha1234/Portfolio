"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, ArrowUpRight, AlertCircle } from "lucide-react";
import { hiringSchema, type HiringFormValues } from "@/lib/validations";
import { PROFILE } from "@/data/profile";

export function HiringForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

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

  const inputClass =
    "w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-blue-accent focus:outline-none";
  const labelClass =
    "block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted";

  if (status === "success") {
    return (
      <div className="py-10">
        <CheckCircle2 className="h-8 w-8 text-green-accent" />
        <h4 className="mt-4 font-display text-3xl font-bold text-white">
          Opportunity received.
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
          <label htmlFor="recruiterName" className={labelClass}>Recruiter Name *</label>
          <input id="recruiterName" placeholder="Alex Sharma" className={inputClass} {...register("recruiterName")} />
          {errors.recruiterName && <p className="mt-1 text-xs text-red-accent">{errors.recruiterName.message}</p>}
        </div>
        <div>
          <label htmlFor="companyName" className={labelClass}>Company Name *</label>
          <input id="companyName" placeholder="Acme Technologies" className={inputClass} {...register("companyName")} />
          {errors.companyName && <p className="mt-1 text-xs text-red-accent">{errors.companyName.message}</p>}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="workEmail" className={labelClass}>Work Email *</label>
          <input id="workEmail" type="email" placeholder="alex@company.com" className={inputClass} {...register("workEmail")} />
          {errors.workEmail && <p className="mt-1 text-xs text-red-accent">{errors.workEmail.message}</p>}
        </div>
        <div>
          <label htmlFor="jobTitle" className={labelClass}>Job Title *</label>
          <input id="jobTitle" placeholder="Full-Stack Software Engineer" className={inputClass} {...register("jobTitle")} />
          {errors.jobTitle && <p className="mt-1 text-xs text-red-accent">{errors.jobTitle.message}</p>}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-3">
        <div>
          <label htmlFor="employmentType" className={labelClass}>Employment Type *</label>
          <select id="employmentType" className={`${inputClass} bg-[#050505]`} {...register("employmentType")}>
            <option value="Full-Time">Full-Time</option>
            <option value="Contract-to-Hire">Contract-to-Hire</option>
            <option value="Internship / Graduate">Internship / Graduate</option>
          </select>
        </div>
        <div>
          <label htmlFor="workArrangement" className={labelClass}>Arrangement *</label>
          <select id="workArrangement" className={`${inputClass} bg-[#050505]`} {...register("workArrangement")}>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>
        <div>
          <label htmlFor="hiringLocation" className={labelClass}>Location *</label>
          <input id="hiringLocation" placeholder="Bengaluru / Remote" className={inputClass} {...register("location")} />
          {errors.location && <p className="mt-1 text-xs text-red-accent">{errors.location.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="additionalInfo" className={labelClass}>Additional Information</label>
        <textarea id="additionalInfo" rows={2} placeholder="Team focus, stack, or interview notes..." className={inputClass} {...register("additionalInfo")} />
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
        className="group inline-flex items-center gap-2 border-b-2 border-blue-accent pb-2 font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-blue-accent disabled:opacity-50"
      >
        {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        <span>Discuss an Opportunity</span>
        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </form>
  );
}
