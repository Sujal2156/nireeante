import { z } from "zod";

export const channelSchema = z.enum(["email", "whatsapp", "both"]);
export type NotifyChannel = z.infer<typeof channelSchema>;

// Normalize phone input: strip spaces, hyphens, parentheses, and plus sign
const normalizePhone = (val: string) => val.replace(/[\s()+-]+/g, "");

// Indian mobile regex: 10 digits starting with 6-9, optionally prefixed with +91, 91, or 0
const phoneRegex = /^(?:\+?91|0)?[6-9]\d{9}$/;

const phoneSchema = z
  .string()
  .trim()
  .transform(normalizePhone)
  .pipe(z.string().regex(phoneRegex, "Enter a valid 10-digit Indian mobile number — e.g. 9227123366 or +91 92271 23366."));

export const bookingSchema = z.object({
  serviceSlug: z.string().min(1, "Please choose a service."),
  durationMin: z.number().int().positive().optional(),
  date: z
    .string()
    .min(1, "Please select a date.")
    .refine((d) => {
      // Parse YYYY-MM-DD as local date (IST) to avoid timezone shift
      const [y, m, day] = d.split("-").map(Number);
      const picked = new Date(y, m - 1, day);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return picked >= today;
    }, "Date cannot be in the past."),
  time: z.string().min(1, "Please select a time."),
  name: z.string().trim().min(2, "Please enter your full name."),
  phone: phoneSchema,
  email: z.string().trim().email("Please enter a valid email."),
  notes: z.string().max(500).optional().or(z.literal("")),
  channel: channelSchema,
});

export type BookingInput = z.infer<typeof bookingSchema>;