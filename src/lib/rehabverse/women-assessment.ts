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
export const WOMEN_FLAG_IDS = ["wf_bleeding", "wf_wound", "wf_urine", "wf_bulge", "wf_pregnancy", "wf_pm_bleeding", "wf_uti", "wf_stool_blood", "wf_arm_swelling", "wf_pelvic_pain"] as const;
export const GENERAL_FLAG_IDS = ["rf_dvt", "rf_chest", "rf_bladder", "rf_cardiac_exercise_unsafe", "rf_falls_blackouts"] as const;

/** Conditions she may already know about (tick any). The physiotherapist reads them with everything else; none of them is a diagnosis made here. */
export const CONDITIONS: { id: string; label: Bi; en: string }[] = [
  { id: "prolapse", label: { en: "Pelvic organ prolapse (a bulge or dropping feeling)", ru: "Pelvic organ prolapse (ubhaar ya neeche girne ka ehsaas)" }, en: "pelvic organ prolapse" },
  { id: "pelvic_pain", label: { en: "Long-lasting pelvic pain", ru: "Pelvic ka lamba dard" }, en: "chronic pelvic pain" },
  { id: "intimacy_pain", label: { en: "Pain with intercourse", ru: "Ta'alluq mein dard" }, en: "pain with intercourse" },
  { id: "endometriosis", label: { en: "Endometriosis or very painful periods", ru: "Endometriosis ya bohat dardnaak periods" }, en: "endometriosis or severe period pain" },
  { id: "pcos", label: { en: "PCOS", ru: "PCOS" }, en: "PCOS" },
  { id: "osteoporosis", label: { en: "Osteoporosis or low bone density", ru: "Osteoporosis ya haddiyon ki kam density" }, en: "osteoporosis or low bone density" },
  { id: "spine_fracture", label: { en: "A broken bone in my spine", ru: "Reerh ki haddi mein fracture" }, en: "previous spinal fracture" },
  { id: "menopause", label: { en: "Menopause or perimenopause", ru: "Menopause ya perimenopause" }, en: "menopause or perimenopause" },
  { id: "knee_oa", label: { en: "Knee arthritis", ru: "Ghutne ka arthritis" }, en: "knee osteoarthritis" },
  { id: "breast_surgery", label: { en: "Breast or lymph node surgery or radiotherapy", ru: "Breast ya lymph node ki surgery ya radiotherapy" }, en: "breast or lymph node surgery or radiotherapy" },
  { id: "lymphoedema", label: { en: "Arm swelling (lymphoedema)", ru: "Bazu ki sooj (lymphoedema)" }, en: "arm lymphoedema" },
  { id: "carpal", label: { en: "Tingling or numb hands", ru: "Haathon mein jhunjhuni ya sunn-pan" }, en: "tingling or numb hands (carpal tunnel)" },
  { id: "constipation", label: { en: "Long-term constipation", ru: "Lamba qabz" }, en: "long-term constipation" },
  { id: "diastasis", label: { en: "Tummy separation after pregnancy (diastasis recti)", ru: "Hamal ke baad pait ka alag hona (diastasis recti)" }, en: "diastasis recti" },
  { id: "scar", label: { en: "A caesarean or abdominal scar that is sore or tight", ru: "Caesarean ya pait ka nishan jo dukhta ya khinchta hai" }, en: "sore or tight caesarean or abdominal scar" },
];
