/**
 * The women's assessment: what a woman is asked when she starts. Female-specific concerns are tapped, then mapped onto the fields the clinic's
 * assessment record already has (areas, symptoms, plain-language text), so the physiotherapist reads everything in one place.
 */
import type { Bi } from "./women-intake";

export type Concern = { id: string; label: Bi; region: "lumbar" | "hip"; symptom: string };
export const CONCERNS: Concern[] = [
  { id: "scar", label: { en: "Pain or pulling around the scar or lower tummy", ru: "Scar ya nichle pait ke gird dard ya khinchao" }, region: "lumbar", symptom: "pain" },
  { id: "backpain", label: { en: "Lower back pain", ru: "Kamar ke nichle hissay mein dard" }, region: "lumbar", symptom: "pain" },
  { id: "heavy", label: { en: "A heavy or dragging feeling in the pelvis", ru: "Pelvis mein bhaari pan ya khinchao" }, region: "hip", symptom: "other" },
  { id: "leak", label: { en: "Leaking urine when I cough, sneeze, laugh or lift", ru: "Khansne, chheenkne, hansne ya uthane par peshab ka rishna" }, region: "hip", symptom: "other" },
  { id: "urgency", label: { en: "A sudden strong need to pass urine", ru: "Achanak tez peshab ki hajat" }, region: "hip", symptom: "other" },
  { id: "bowel", label: { en: "Constipation or straining to open the bowels", ru: "Qabz ya pakhana nikalne mein zor" }, region: "lumbar", symptom: "other" },
  { id: "core", label: { en: "My tummy and core feel weak", ru: "Pait aur core kamzor mehsoos hota hai" }, region: "lumbar", symptom: "weakness" },
  { id: "hip", label: { en: "Hip, groin or leg pain or heaviness", ru: "Kulhe, groin ya taang mein dard ya bhaari pan" }, region: "hip", symptom: "pain" },
  { id: "tired", label: { en: "Tiredness and low energy", ru: "Thakan aur kam taqat" }, region: "lumbar", symptom: "reduced_endurance" },
  { id: "walking", label: { en: "Hard to walk or stand for long", ru: "Zyada der chalna ya khare rehna mushkil" }, region: "hip", symptom: "walking_difficulty" },
  { id: "daily", label: { en: "Hard to do housework or lift my children", ru: "Ghar ke kaam ya bachon ko uthana mushkil" }, region: "lumbar", symptom: "functional_limitation" },
  { id: "mood", label: { en: "Low mood, poor sleep or hot flushes", ru: "Udaasi, kam neend ya garmi ki lehar" }, region: "lumbar", symptom: "other" },
];

export const GOALS: { id: string; label: Bi }[] = [
  { id: "walk", label: { en: "Walk comfortably", ru: "Aaram se chalna" } },
  { id: "housework", label: { en: "Do housework again", ru: "Ghar ke kaam dobara karna" } },
  { id: "lift", label: { en: "Lift and carry my children", ru: "Bachon ko uthana" } },
  { id: "floor", label: { en: "Sit on the floor and pray comfortably", ru: "Zameen par aaram se baithna aur namaz parhna" } },
  { id: "bladder", label: { en: "Feel in control of my bladder", ru: "Bladder par control mehsoos karna" } },
  { id: "sleep", label: { en: "Sleep better", ru: "Behtar neend" } },
  { id: "work", label: { en: "Return to work", ru: "Kaam par wapas jana" } },
  { id: "confidence", label: { en: "Feel strong and confident again", ru: "Dobara mazboot aur pur-aitemaad mehsoos karna" } },
];

/** Women-specific warning signs, as database flag ids, then the general ones that matter for her. */
export const WOMEN_FLAG_IDS = ["wf_bleeding", "wf_wound", "wf_urine", "wf_bulge", "wf_pregnancy"] as const;
export const GENERAL_FLAG_IDS = ["rf_dvt", "rf_chest", "rf_bladder", "rf_cardiac_exercise_unsafe", "rf_falls_blackouts"] as const;
