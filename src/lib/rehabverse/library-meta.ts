/**
 * What a patient wants to know about an exercise at a glance, read from the exercise's own data (no new fields to keep in step):
 * the position it is done in, about how long it takes, whether it needs anything beyond home furniture, and what it is for.
 */
import type { Bi, ExerciseDef } from "./types";

export type Position = "lying" | "sitting" | "standing" | "kneeling";

export const POSITION_LABEL: Record<Position, Bi> = {
  lying: { en: "Lying down", ru: "Let kar" },
  sitting: { en: "Sitting", ru: "Baith kar" },
  standing: { en: "Standing", ru: "Khare ho kar" },
  kneeling: { en: "On hands and knees", ru: "Haathon aur ghutnon par" },
};

export function positionOf(e: ExerciseDef): Position {
  const s = e.setup.en.toLowerCase();
  if (/kneel|hands and knees|all fours/.test(s)) return "kneeling";
  if (/\blie\b|lying|on your back|on your front|on your side/.test(s)) return "lying";
  if (/\bsit|seated|chair|forearm on a table|table, palm/.test(s)) return "sitting";
  return "standing";
}

/** About how many minutes one session takes (a repetition ≈ 3 s plus its hold; the rests between sets). */
export function minutesOf(e: ExerciseDef): number {
  const d = e.dosage as { sets?: number; reps?: number; holdSeconds?: number; restSeconds?: number; side?: string } | undefined;
  if (!d) return 3;
  const sets = d.sets ?? 2, reps = d.reps ?? 10, hold = d.holdSeconds ?? 0, rest = d.restSeconds ?? 30;
  const sides = d.side === "each" ? 2 : 1;
  const seconds = sets * reps * (3 + hold) * sides + Math.max(0, sets - 1) * rest;
  return Math.max(2, Math.round(seconds / 60));
}

/** Needs something beyond what every home has (a band, a weight, a ball, a step, a strap, a foam roller). */
export function needsKit(e: ExerciseDef): boolean {
  const q = String(e.equipment ?? "").toLowerCase();
  if (!q || q === "none") return false;
  return /band|dumbbell|weight|ball|step|strap|roller|theraband|kettlebell|cuff|bottle/.test(q);
}

/** Who the exercise is for, read from its indications and summary. */
export const GOALS: { id: string; label: Bi; re: RegExp }[] = [
  { id: "surgery", label: { en: "After surgery", ru: "Surgery ke baad" }, re: /surgery|surgical|operation|hysterectomy|caesarean|cesarean|abdominal|post-?op|arthroplasty|mastectomy|lymph node/i },
  { id: "pelvic", label: { en: "Pelvic floor and bladder", ru: "Pelvic floor aur peshab ka control" }, re: /pelvic floor|pelvic pain|incontinence|bladder|prolapse|urgency|continence|leak/i },
  { id: "pregnancy", label: { en: "Pregnancy", ru: "Hamal" }, re: /pregnan|antenatal/i },
  { id: "postnatal", label: { en: "After delivery", ru: "Delivery ke baad" }, re: /postnatal|postpartum|childbirth|delivery|diastasis|abdominal separation/i },
  { id: "bones", label: { en: "Menopause and bones", ru: "Menopause aur haddiyan" }, re: /menopause|bone|osteopor|fracture|muscle and bone/i },
  { id: "bowel", label: { en: "Bowel habits", ru: "Pakhane ki aadat" }, re: /constipation|bowel|toilet|straining/i },
  { id: "pain", label: { en: "Pelvic and back pain", ru: "Pelvic aur kamar ka dard" }, re: /pelvic pain|pelvic girdle|low back|back pain|tight hips/i },
  { id: "arm", label: { en: "Arm and breast surgery care", ru: "Bazu aur breast surgery ke baad" }, re: /lymph|breast|arm swelling|axillary/i },
  { id: "hands", label: { en: "Hands and wrists", ru: "Haath aur kalai" }, re: /carpal|tunnel|wrist|hand/i },
  { id: "arthritis", label: { en: "Arthritis and stiffness", ru: "Arthritis aur akdan" }, re: /arthritis|osteoarthritis|stiff|frozen|capsulitis/i },
  { id: "balance", label: { en: "Balance and falls", ru: "Balance aur girna" }, re: /balance|fall|stability|proprioce|unsteady|older adult/i },
  { id: "breathing", label: { en: "Breathing and relaxing", ru: "Saans aur sukoon" }, re: /breathless|breathing|relax|chest expansion/i },
];

export function goalsOf(e: ExerciseDef): string[] {
  const text = `${(e.indications ?? []).join(" ")} ${e.summary.en} ${e.targets}`;
  return GOALS.filter((g) => g.re.test(text)).map((g) => g.id);
}

/** The McKenzie (mechanical diagnosis and therapy) exercises, authored in library/mckenzie.ts. Kept as ids here so the browser does not load that file. */
export const MCKENZIE_IDS: readonly string[] = ["prone-press-up", "double-knees-to-chest", "standing-extension", "standing-flexion"];
export const isMckenzie = (e: { id: string }) => MCKENZIE_IDS.includes(e.id);
