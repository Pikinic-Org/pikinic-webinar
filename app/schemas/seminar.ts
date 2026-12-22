import { z } from "zod";

// The approved 15 questions. The registration API in Pikinic.ng must accept the same values.
export const roles = ["Student", "Parent / guardian", "Prospect (planning to apply)", "Other"] as const;
export const countries = ["UK", "USA", "Italy", "Thailand", "Not sure yet", "Other"] as const;
export const intakes = ["May 2027", "September 2027", "2028 or later", "Not sure yet"] as const;
export const levels = ["Undergraduate", "Master's", "PhD", "Other"] as const;
export const stages = [
  "Haven't applied yet",
  "Applying now",
  "Got an admission offer",
  "Got my visa",
  "Already studying abroad",
] as const;
export const interests = ["Mind Ready", "Money Ready", "Mission Ready", "All three"] as const;
export const consultations = ["Yes, please contact me", "Maybe later", "No, thanks"] as const;
export const channels = ["Instagram", "TikTok", "Facebook", "WhatsApp", "Friend or family", "Pikinic team", "Other"] as const;

/** 0803… and 803… become +234803…; anything else keeps its own country code. */
export function normalisePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (value.trim().startsWith("+")) return `+${digits}`;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (/^0[789]\d{9}$/.test(digits)) return `+234${digits.slice(1)}`;
  if (/^[789]\d{9}$/.test(digits)) return `+234${digits}`;
  return `+${digits}`;
}

const choose = "Please choose one.";

export const seminarSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address.")),
  whatsapp: z
    .string()
    .trim()
    .refine((v) => /^[0-9+\-\s()]+$/.test(v) && /^\+\d{10,15}$/.test(normalisePhone(v)), {
      message: "Please enter a valid WhatsApp number.",
    }),
  role: z.enum(roles, { error: choose }),
  childName: z.string().trim().max(120).optional(),
  city: z.string().trim().max(120).optional(),
  countries: z.array(z.enum(countries), { error: "Please choose at least one." }).min(1, "Please choose at least one."),
  intake: z.enum(intakes, { error: choose }),
  level: z.enum(levels, { error: choose }),
  stage: z.enum(stages, { error: choose }),
  interest: z.enum(interests, { error: choose }),
  question: z.string().trim().max(1000, "Please keep this under 1,000 characters.").optional(),
  consultation: z.enum(consultations, { error: choose }),
  channel: z.enum(channels, { error: choose }),
  consent: z.literal(true, { error: "We need your permission to send the Zoom link." }),
});

export type SeminarInput = z.input<typeof seminarSchema>;
export type SeminarOutput = z.output<typeof seminarSchema>;
