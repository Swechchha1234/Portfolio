import { z } from "zod";
import { checkEmailSyntaxAndDomain } from "./emailCheck";

const verifiedEmailField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Please enter a valid ${label}`)
    .max(150)
    .superRefine((val, ctx) => {
      const check = checkEmailSyntaxAndDomain(val);
      if (!check.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: check.error || `Please enter a valid ${label}`,
        });
      }
    });

export const hiringSchema = z.object({
  type: z.literal("hiring"),
  recruiterName: z.string().trim().min(2, "Please enter your name").max(100),
  companyName: z.string().trim().min(2, "Please enter the company name").max(120),
  workEmail: verifiedEmailField("work email"),
  jobTitle: z.string().trim().min(2, "Please enter the role title").max(120),
  employmentType: z.enum(["Full-Time", "Contract-to-Hire", "Internship / Graduate"]),
  workArrangement: z.enum(["Remote", "Hybrid", "On-site"]),
  location: z.string().trim().min(2, "Please enter location or timezone").max(120),
  additionalInfo: z
    .string()
    .trim()
    .max(2000, "Please keep details under 2000 characters")
    .optional()
    .or(z.literal("")),
  website: z.string().max(500).optional(),
});

export const PROJECT_TYPES = [
  "Website Development",
  "Frontend Development",
  "Backend Development",
  "Full-Stack Application",
  "AI Chatbot",
  "RAG Application",
  "API Integration",
  "Other",
] as const;

export const CURRENCIES = [
  { code: "INR", symbol: "₹", label: "INR (₹)" },
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
  { code: "AUD", symbol: "A$", label: "AUD (A$)" },
  { code: "OTHER", symbol: "", label: "Other Currency" },
] as const;

export const freelanceSchema = z.object({
  type: z.literal("freelance"),
  clientName: z.string().trim().min(2, "Please enter your name").max(100),
  email: verifiedEmailField("email address"),
  businessName: z.string().trim().max(120).optional().or(z.literal("")),
  projectType: z.enum(PROJECT_TYPES),
  requiredServices: z
    .string()
    .trim()
    .min(2, "Please list the services needed")
    .max(300),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please share a brief overview (at least 15 characters)")
    .max(3000),
  budgetCurrency: z.enum(["INR", "USD", "EUR", "GBP", "AUD", "OTHER"]),
  customCurrency: z.string().trim().max(24).optional().or(z.literal("")),
  estimatedBudget: z
    .string()
    .trim()
    .min(1, "Please enter your estimated budget")
    .max(80),
  expectedTimeline: z.string().trim().min(1, "Please select an expected timeline").max(80),
  additionalRequirements: z.string().trim().max(2000).optional().or(z.literal("")),
  website: z.string().max(500).optional(),
});

export const contactPayloadSchema = z.discriminatedUnion("type", [
  hiringSchema,
  freelanceSchema,
]);

export type HiringFormValues = z.infer<typeof hiringSchema>;
export type FreelanceFormValues = z.infer<typeof freelanceSchema>;
export type ContactPayload = z.infer<typeof contactPayloadSchema>;
