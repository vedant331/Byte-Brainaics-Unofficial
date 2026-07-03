import { z } from "zod";
import { ACADEMIC_YEARS } from "@/lib/constants";

const trackSlugs = [
  "ai_ml",
  "agentic_ai",
  "iot_sustainability",
  "healthtech",
  "blockchain_fintech",
  "open_innovation",
] as const;

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9][0-9\s-]{8,14}$/, "Enter a valid phone number");

const person = z.object({
  full_name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  phone,
});

export const academicYear = z.enum(ACADEMIC_YEARS);
export const track = z.enum(trackSlugs);

/** Solo registration -> goes into the auto-match pool. */
export const soloSchema = z.object({
  type: z.literal("solo"),
  full_name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email(),
  phone,
  college: z.string().trim().min(2, "College is required").max(120),
  department: z.string().trim().min(1, "Department is required").max(80),
  academic_year: academicYear,
  preferred_track: track,
});

/** Team registration -> exactly 3 members (leader + 2). */
const teamObject = z.object({
  type: z.literal("team"),
  team_name: z.string().trim().min(2, "Team name is required").max(60),
  college: z.string().trim().min(2, "College is required").max(120),
  department: z.string().trim().min(1, "Department is required").max(80),
  academic_year: academicYear,
  track,
  leader: person,
  member2: person,
  member3: person,
});

// Discriminated unions require plain ZodObjects, so the unique-email rule is
// applied as a separate refinement (reused by the form schema and the union).
function checkUniqueEmails(
  data: { leader: { email: string }; member2: { email: string }; member3: { email: string } },
  ctx: z.RefinementCtx
) {
  const emails = [data.leader.email, data.member2.email, data.member3.email];
  const seen = new Set<string>();
  emails.forEach((e, i) => {
    if (seen.has(e)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Each member must have a unique email",
        path: [["leader", "member2", "member3"][i], "email"],
      });
    }
    seen.add(e);
  });
}

export const teamSchema = teamObject.superRefine(checkUniqueEmails);

export const registrationSchema = z
  .discriminatedUnion("type", [soloSchema, teamObject])
  .superRefine((data, ctx) => {
    if (data.type === "team") checkUniqueEmails(data, ctx);
  });

export type SoloInput = z.infer<typeof soloSchema>;
export type TeamInput = z.infer<typeof teamSchema>;
export type RegistrationInput = z.infer<typeof registrationSchema>;

// ── Auth ──────────────────────────────────────────────────────
export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;

// ── ByteCoins award (admin) ───────────────────────────────────
export const awardSchema = z.object({
  team_id: z.string().uuid().optional(),
  user_id: z.string().uuid().optional(),
  amount: z.coerce.number().int().refine((n) => n !== 0, "Amount can't be zero"),
  reason: z.string().trim().min(2).max(40),
  note: z.string().trim().max(160).optional(),
});
export type AwardInput = z.infer<typeof awardSchema>;
