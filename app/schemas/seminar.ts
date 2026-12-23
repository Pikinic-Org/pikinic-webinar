import { z } from "zod";

// The short form: contact details, role and consultation. Admissions asks the rest later.
// The registration API in Pikinic.ng must accept the same values.
export const roles = ["Student", "Parent / guardian", "Prospect (planning to apply)", "Other"] as const;
export const consultations = ["Yes, please contact me", "No, thanks"] as const;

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
  consultation: z.enum(consultations, { error: choose }),
  consent: z.literal(true, { error: "We need your permission to send the Zoom link." }),
});

export type SeminarInput = z.input<typeof seminarSchema>;
export type SeminarOutput = z.output<typeof seminarSchema>;
