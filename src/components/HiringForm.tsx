"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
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
      setFeedback(
        "Thank you! Your opportunity details have been sent to Swechchha. Expect a reply soon."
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
          Opportunity Received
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
          <label htmlFor="recruiterName" className={labelClass}>
            Recruiter Name *
          </label>
          <input
            id="recruiterName"
            type="text"
            placeholder="Alex Sharma"
            className={fieldClass}
            {...register("recruiterName")}
          />
          {errors.recruiterName && (
            <p className="mt-1 text-xs text-terracotta">{errors.recruiterName.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="companyName" className={labelClass}>
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="Acme Technologies"
            className={fieldClass}
            {...register("companyName")}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-terracotta">{errors.companyName.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="workEmail" className={labelClass}>
            Work Email *
          </label>
          <input
            id="workEmail"
            type="email"
            placeholder="alex@company.com"
            className={fieldClass}
            {...register("workEmail")}
          />
          {errors.workEmail && (
            <p className="mt-1 text-xs text-terracotta">{errors.workEmail.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="jobTitle" className={labelClass}>
            Job Title *
          </label>
          <input
            id="jobTitle"
            type="text"
            placeholder="Full-Stack Software Engineer"
            className={fieldClass}
            {...register("jobTitle")}
          />
          {errors.jobTitle && (
            <p className="mt-1 text-xs text-terracotta">{errors.jobTitle.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="employmentType" className={labelClass}>
            Employment Type *
          </label>
          <select id="employmentType" className={fieldClass} {...register("employmentType")}>
            <option value="Full-Time">Full-Time</option>
            <option value="Contract-to-Hire">Contract-to-Hire</option>
            <option value="Internship / Graduate">Internship / Graduate</option>
          </select>
        </div>
        <div>
          <label htmlFor="workArrangement" className={labelClass}>
            Arrangement *
          </label>
          <select id="workArrangement" className={fieldClass} {...register("workArrangement")}>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>
        <div>
          <label htmlFor="hiringLocation" className={labelClass}>
            Location *
          </label>
          <input
            id="hiringLocation"
            type="text"
            placeholder="Bengaluru / Remote"
            className={fieldClass}
            {...register("location")}
          />
          {errors.location && (
            <p className="mt-1 text-xs text-terracotta">{errors.location.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="additionalInfo" className={labelClass}>
          Additional Information
        </label>
        <textarea
          id="additionalInfo"
          rows={3}
          placeholder="Team focus, tech stack, or interview process notes..."
          className={fieldClass}
          {...register("additionalInfo")}
        />
        {errors.additionalInfo && (
          <p className="mt-1 text-xs text-terracotta">{errors.additionalInfo.message}</p>
        )}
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
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-[#241D1B] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-peach" />
            Discuss an Opportunity
          </>
        )}
      </button>
    </form>
  );
}
