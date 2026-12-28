"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { hiringSchema, type HiringFormValues } from "@/lib/validations";
import { sendViaDirectEmailRelay } from "@/lib/directEmail";
import { checkEmailSyntaxAndDomain } from "@/lib/emailCheck";
import { PROFILE } from "@/data/profile";

export function HiringForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [emailSuggestion, setEmailSuggestion] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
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

  const watchedWorkEmail = watch("workEmail") || "";
  const liveEmailCheck = watchedWorkEmail.trim()
    ? checkEmailSyntaxAndDomain(watchedWorkEmail)
    : null;

  const onSubmit = async (values: HiringFormValues) => {
    setStatus("idle");
    setFeedback("");
    setEmailSuggestion(null);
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
        setEmailSuggestion(data?.suggestion || null);
        return;
      }

      let activationNote = "";
      if (data.relay === "formsubmit" && data.toEmail) {
        const relayed = await sendViaDirectEmailRelay({
          toEmail: data.toEmail,
          subject: data.subject || `New Hiring Opportunity from ${values.recruiterName}`,
          replyTo: data.replyTo || values.workEmail,
          message: data.text || "",
        });
        if (!relayed.ok) {
          setStatus("error");
          setFeedback(relayed.error || `Could not send right now. Please email ${PROFILE.email}.`);
          return;
        }
        if (relayed.needsActivation) {
          activationNote =
            " One-time setup: please ask Swechchha to click 'Activate Form' in the confirmation email sent to swechchhapersonal@gmail.com so future messages arrive instantly.";
        }
      }

      setStatus("success");
      setFeedback(
        `Opportunity details sent straight to Swechchha. Expect a prompt reply.${activationNote}`
      );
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
    "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-base text-white placeholder:text-white/40 transition-colors focus:border-cyber-yellow focus:outline-none";
  const labelClass =
    "block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary";

  if (status === "success") {
    return (
      <div className="py-10">
        <CheckCircle2 className="h-8 w-8 text-cyber-green" />
        <h4 className="mt-4 font-display text-3xl font-bold text-white">Opportunity sent.</h4>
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
          {errors.workEmail ? (
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-cyber-yellow">
              <span>{errors.workEmail.message}</span>
              {liveEmailCheck?.suggestion && (
                <button
                  type="button"
                  onClick={() =>
                    setValue("workEmail", liveEmailCheck.suggestion || "", {
                      shouldValidate: true,
                    })
                  }
                  className="underline decoration-cyber-yellow underline-offset-2 hover:text-white"
                >
                  Use {liveEmailCheck.suggestion}
                </button>
              )}
            </div>
          ) : liveEmailCheck?.valid ? (
            <p className="mt-1 flex items-center gap-1 text-xs text-cyber-green">
              <CheckCircle2 className="h-3 w-3" /> Email verified
            </p>
          ) : null}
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
        <div className="flex flex-wrap items-start gap-2 text-sm text-cyber-yellow">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
          {emailSuggestion && (
            <button
              type="button"
              onClick={() => {
                setValue("workEmail", emailSuggestion, { shouldValidate: true });
                setEmailSuggestion(null);
                setStatus("idle");
              }}
              className="underline decoration-cyber-yellow underline-offset-2 hover:text-white"
            >
              Use {emailSuggestion}
            </button>
          )}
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
