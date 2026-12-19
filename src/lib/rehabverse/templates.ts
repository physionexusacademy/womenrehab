/**
 * Starter programmes for the clinician's builder. They are DRAFT suggestions assembled from the
 * 3D library, to save typing: the physiotherapist adapts exercises, doses and precautions to the
 * patient, and approves the programme. They are not a prescription and not condition-specific advice.
 * Every exercise id must exist in the library (checked by validate:rehabverse-library).
 */
export type TemplateLine = { id: string; sets?: number; reps?: number; hold?: number };
export type TemplateDay = { title: string; note?: string; exercises: TemplateLine[] };
export type ProgrammeTemplate = {
  id: string;
  title: string;
  goal: string;
  /** Library regions it draws on (for filtering and display). */
  regions: string[];
  summary: string;
  frequency: string;
  days: TemplateDay[];
  /** Generic starter programmes are NOT part of the study: a study participant's programme follows the study programme (study-programme.ts). */
  nonStudy: true;
};

const MOVE_NOTE = "Move slowly and breathe. A mild ache (up to about 3–4 out of 10) can be normal, but stop if the pain is sharp, spreading or worse the next day, and tell us in your feedback.";
const BALANCE_NOTE = "Do these next to a counter or wall so you can steady yourself. Stop if you feel dizzy or unsteady, and tell us in your feedback.";

const WOMEN_NOTE = "Breathe out as you squeeze and lift gently; never hold your breath or push down. Stop and tell your therapist or doctor about bleeding, burning with urine, a bulge or heaviness down below, or a hot swollen calf.";

const HYST_NOTE = "After a hysterectomy your surgeon decides when each step may start. Do not lift, strain or push down, and breathe out as you move. Stop and contact your surgeon or doctor today for fever, a wound that is red, leaking or opening, foul-smelling discharge, heavy bleeding, a hot swollen calf, chest pain or breathlessness.";


const PELVIC_RELAX_NOTE = "Let everything soften; never push, bear down or squeeze. Stop and tell your physiotherapist about new or worsening pain, bleeding, fever or burning when passing urine. If pain with intercourse or pelvic pain is new or severe, see your doctor first.";
const PROLAPSE_NOTE = "Breathe out on every effort and never hold your breath or bear down. Squeeze exercises are only for the stage and symptoms your physiotherapist has assessed. Stop and tell us about new bleeding, a bigger bulge, burning when passing urine or severe pain.";
const PREGNANCY_NOTE = "Only with your doctor's or midwife's agreement. After the first trimester avoid lying flat on your back for long: use side-lying or sitting as your clinician advises. Stop and get urgent help for bleeding, fluid leaking, chest pain, severe breathlessness or a painful swollen calf.";
const BONE_NOTE = "If you have had a spinal fracture or have very high fracture risk, avoid bending forward under load and high-impact moves unless your clinician clears them. Hold a firm support for standing exercises and stop if you feel dizzy.";
const ARM_NOTE = "Only after your surgeon or lymphoedema team allows. Gentle movement only, no weights. New rapid swelling, redness, warmth, fever or sudden arm pain needs medical review the same day.";
const SCREEN_NOTE = "Exercise helps but does not cure underlying disease. Keep seeing your doctor. Stop and report chest pain, fainting, breathlessness or a painful swollen calf.";

export const TEMPLATES: ProgrammeTemplate[] = [
  {
    id: "low-back-gentle", title: "Low back — gentle start", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Calm the back, regain easy movement and build basic trunk and hip control.",
    summary: "5 days: gentle mobility, then core control and hip strength.",
    nonStudy: true,
    days: [
      { title: "Settle and move", note: MOVE_NOTE, exercises: [{ id: "knee-to-chest", sets: 2, reps: 8 }, { id: "knee-rock", sets: 2, reps: 10 }, { id: "glute-bridge", sets: 2, reps: 8, hold: 3 }] },
      { title: "Mobility and first core work", note: MOVE_NOTE, exercises: [{ id: "knee-to-chest", sets: 2, reps: 8 }, { id: "cat-camel", sets: 2, reps: 8 }, { id: "glute-bridge", sets: 2, reps: 10, hold: 3 }, { id: "dead-bug", sets: 2, reps: 6 }] },
      { title: "Build control", note: MOVE_NOTE, exercises: [{ id: "cat-camel", sets: 2, reps: 10 }, { id: "bird-dog", sets: 2, reps: 6, hold: 5 }, { id: "dead-bug", sets: 2, reps: 8 }, { id: "hip-hinge", sets: 2, reps: 8 }] },
      { title: "Strength and control", note: MOVE_NOTE, exercises: [{ id: "bird-dog", sets: 3, reps: 6, hold: 5 }, { id: "glute-bridge", sets: 3, reps: 10, hold: 3 }, { id: "clamshell", sets: 2, reps: 12 }, { id: "hip-hinge", sets: 3, reps: 8 }] },
      { title: "Put it together", note: MOVE_NOTE, exercises: [{ id: "cat-camel", sets: 2, reps: 10 }, { id: "bird-dog", sets: 3, reps: 8, hold: 5 }, { id: "dead-bug", sets: 3, reps: 8 }, { id: "hip-hinge", sets: 3, reps: 10 }] },
    ],
  },
  {
    id: "neck-posture", title: "Neck stiffness and posture", regions: ["cervical", "thoracic"], frequency: "Once or twice a day",
    goal: "Ease neck stiffness and improve upper-back and shoulder-blade control.",
    summary: "4 days: neck mobility, then posture and mid-back work.",
    nonStudy: true,
    days: [
      { title: "Gentle neck movement", note: MOVE_NOTE, exercises: [{ id: "chin-tuck", sets: 2, reps: 8, hold: 3 }, { id: "neck-rotation", sets: 2, reps: 8 }, { id: "neck-side-bend", sets: 2, reps: 8 }] },
      { title: "Stretch and settle", note: MOVE_NOTE, exercises: [{ id: "chin-tuck", sets: 2, reps: 10, hold: 3 }, { id: "upper-trapezius-stretch", sets: 2, hold: 20 }, { id: "neck-rotation", sets: 2, reps: 10 }] },
      { title: "Posture and shoulder blades", note: MOVE_NOTE, exercises: [{ id: "chin-tuck", sets: 2, reps: 10, hold: 3 }, { id: "shoulder-blade-squeeze", sets: 2, reps: 10, hold: 3 }, { id: "thoracic-extension-chair", sets: 2, reps: 8 }] },
      { title: "Mid-back mobility", note: MOVE_NOTE, exercises: [{ id: "shoulder-blade-squeeze", sets: 3, reps: 10, hold: 3 }, { id: "open-book", sets: 2, reps: 8 }, { id: "upper-trapezius-stretch", sets: 2, hold: 20 }] },
    ],
  },
  {
    id: "shoulder-early", title: "Shoulder — early mobility to strength", regions: ["shoulder"], frequency: "Once a day",
    goal: "Restore comfortable shoulder movement, then build rotator cuff and shoulder-blade strength.",
    summary: "5 days: pendulum and assisted movement, then band strengthening.",
    nonStudy: true,
    days: [
      { title: "Relax and swing", note: MOVE_NOTE, exercises: [{ id: "codman-pendulum", sets: 2, reps: 10 }, { id: "wand-flexion", sets: 2, reps: 8 }] },
      { title: "Assisted movement and stretch", note: MOVE_NOTE, exercises: [{ id: "codman-pendulum", sets: 2, reps: 10 }, { id: "wand-flexion", sets: 2, reps: 10 }, { id: "cross-body-shoulder-stretch", sets: 2, hold: 20 }] },
      { title: "Active control", note: MOVE_NOTE, exercises: [{ id: "wand-flexion", sets: 2, reps: 10 }, { id: "wall-angel", sets: 2, reps: 8 }, { id: "sidelying-external-rotation", sets: 2, reps: 8 }] },
      { title: "Begin strengthening", note: MOVE_NOTE, exercises: [{ id: "wall-angel", sets: 2, reps: 10 }, { id: "band-external-rotation", sets: 2, reps: 10 }, { id: "seated-band-row", sets: 2, reps: 10 }] },
      { title: "Strength and range", note: MOVE_NOTE, exercises: [{ id: "band-external-rotation", sets: 3, reps: 10 }, { id: "band-internal-rotation", sets: 2, reps: 10 }, { id: "scaption-full-can", sets: 2, reps: 8 }, { id: "seated-band-row", sets: 3, reps: 10 }] },
    ],
  },
  {
    id: "knee-strength", title: "Knee — gentle strengthening", regions: ["knee", "hip"], frequency: "Once a day",
    goal: "Regain knee movement and thigh strength, and return to stairs and standing from a chair.",
    summary: "5 days: quadriceps activation and range, then functional strengthening.",
    nonStudy: true,
    days: [
      { title: "Wake up the thigh", note: MOVE_NOTE, exercises: [{ id: "quad-set", sets: 2, reps: 10, hold: 5 }, { id: "heel-slide", sets: 2, reps: 10 }, { id: "straight-leg-raise", sets: 2, reps: 8 }] },
      { title: "Range and strength", note: MOVE_NOTE, exercises: [{ id: "quad-set", sets: 2, reps: 10, hold: 5 }, { id: "short-arc-quad", sets: 2, reps: 10, hold: 3 }, { id: "heel-slide", sets: 2, reps: 12 }, { id: "seated-knee-extension", sets: 2, reps: 10, hold: 3 }] },
      { title: "Stand and squat", note: MOVE_NOTE, exercises: [{ id: "mini-squat", sets: 2, reps: 10 }, { id: "sit-to-stand", sets: 2, reps: 8 }, { id: "straight-leg-raise", sets: 3, reps: 10 }] },
      { title: "Build the thigh", note: MOVE_NOTE, exercises: [{ id: "wall-squat", sets: 2, reps: 6, hold: 10 }, { id: "terminal-knee-extension", sets: 2, reps: 10, hold: 3 }, { id: "standing-hamstring-curl", sets: 2, reps: 10 }] },
      { title: "Functional strength", note: MOVE_NOTE, exercises: [{ id: "step-up", sets: 2, reps: 8 }, { id: "sit-to-stand", sets: 3, reps: 10 }, { id: "wall-squat", sets: 3, reps: 6, hold: 10 }] },
    ],
  },
  {
    id: "hip-control", title: "Hip — strength and mobility", regions: ["hip", "lumbar"], frequency: "Once a day",
    goal: "Improve hip strength and control, and ease hip and buttock tightness.",
    summary: "4 days: side-lying strength, bridging, then standing control.",
    nonStudy: true,
    days: [
      { title: "Wake up the hip", note: MOVE_NOTE, exercises: [{ id: "clamshell", sets: 2, reps: 10 }, { id: "glute-bridge", sets: 2, reps: 8, hold: 3 }, { id: "figure-4-stretch", sets: 2, hold: 20 }] },
      { title: "Side-lying strength", note: MOVE_NOTE, exercises: [{ id: "clamshell", sets: 3, reps: 12 }, { id: "sidelying-hip-abduction", sets: 2, reps: 10 }, { id: "glute-bridge", sets: 3, reps: 10, hold: 3 }] },
      { title: "Stretch and hinge", note: MOVE_NOTE, exercises: [{ id: "hip-flexor-stretch-edge", sets: 2, hold: 20 }, { id: "figure-4-stretch", sets: 2, hold: 20 }, { id: "hip-hinge", sets: 2, reps: 8 }] },
      { title: "Standing control", note: MOVE_NOTE, exercises: [{ id: "standing-hip-abduction", sets: 2, reps: 10 }, { id: "standing-hip-extension", sets: 2, reps: 10 }, { id: "hip-hinge", sets: 3, reps: 8 }] },
    ],
  },
  {
    id: "ankle-return", title: "Ankle — return to walking and balance", regions: ["ankle_foot"], frequency: "Once a day",
    goal: "Restore ankle movement, calf and foot strength, and balance after a sprain (once cleared to load).",
    summary: "5 days: movement and stretch, strengthening, then balance.",
    nonStudy: true,
    days: [
      { title: "Move the ankle", note: MOVE_NOTE, exercises: [{ id: "ankle-pumps", sets: 3, reps: 15 }, { id: "ankle-circles", sets: 2, reps: 10 }, { id: "supine-calf-stretch", sets: 2, hold: 20 }] },
      { title: "Foot and calf", note: MOVE_NOTE, exercises: [{ id: "ankle-circles", sets: 2, reps: 10 }, { id: "towel-scrunch", sets: 2, reps: 12 }, { id: "supine-calf-stretch", sets: 2, hold: 30 }, { id: "double-heel-raise", sets: 2, reps: 10 }] },
      { title: "Ankle strength", note: MOVE_NOTE, exercises: [{ id: "double-heel-raise", sets: 3, reps: 12 }, { id: "ankle-eversion-band", sets: 2, reps: 12 }, { id: "ankle-inversion-band", sets: 2, reps: 12 }, { id: "toe-raise", sets: 2, reps: 12 }] },
      { title: "Start balance", note: BALANCE_NOTE, exercises: [{ id: "single-leg-stance", sets: 3, hold: 20 }, { id: "single-heel-raise", sets: 2, reps: 8 }, { id: "ankle-eversion-band", sets: 3, reps: 12 }] },
      { title: "Balance and control", note: BALANCE_NOTE, exercises: [{ id: "single-leg-stance", sets: 3, hold: 30 }, { id: "marching", sets: 2, reps: 10 }, { id: "single-leg-reach", sets: 2, reps: 6 }] },
    ],
  },
  {
    id: "wrist-elbow", title: "Wrist and elbow — load and movement", regions: ["elbow_hand"], frequency: "Once or twice a day",
    goal: "Ease wrist and forearm tightness and build gradual tolerance to load.",
    summary: "4 days: movement and stretch, then eccentric and grip strengthening.",
    nonStudy: true,
    days: [
      { title: "Move and stretch", note: MOVE_NOTE, exercises: [{ id: "wrist-flexion-extension", sets: 2, reps: 10 }, { id: "forearm-rotation", sets: 2, reps: 10 }, { id: "wrist-flexor-stretch", sets: 2, hold: 20 }, { id: "wrist-extensor-stretch", sets: 2, hold: 20 }] },
      { title: "Glide and grip", note: MOVE_NOTE, exercises: [{ id: "tendon-glides", sets: 2, reps: 8 }, { id: "grip-squeeze", sets: 2, reps: 10, hold: 3 }, { id: "wrist-flexor-stretch", sets: 2, hold: 20 }] },
      { title: "Begin loading", note: MOVE_NOTE, exercises: [{ id: "eccentric-wrist-extension", sets: 2, reps: 10 }, { id: "grip-squeeze", sets: 3, reps: 10, hold: 3 }, { id: "wrist-extensor-stretch", sets: 2, hold: 20 }] },
      { title: "Strength", note: MOVE_NOTE, exercises: [{ id: "eccentric-wrist-extension", sets: 3, reps: 12 }, { id: "eccentric-wrist-flexion", sets: 2, reps: 10 }, { id: "biceps-curl", sets: 2, reps: 10 }, { id: "triceps-band-pushdown", sets: 2, reps: 10 }] },
    ],
  },
  {
    id: "balance-falls", title: "Balance and falls prevention", regions: ["knee", "ankle_foot", "hip"], frequency: "Once a day",
    goal: "Improve leg strength and balance for safer walking and standing up.",
    summary: "4 days: chair strength, heel and toe work, then single-leg balance.",
    nonStudy: true,
    days: [
      { title: "Chair strength", note: BALANCE_NOTE, exercises: [{ id: "sit-to-stand", sets: 2, reps: 8 }, { id: "double-heel-raise", sets: 2, reps: 10 }] },
      { title: "Heels and toes", note: BALANCE_NOTE, exercises: [{ id: "sit-to-stand", sets: 2, reps: 10 }, { id: "double-heel-raise", sets: 2, reps: 12 }, { id: "toe-raise", sets: 2, reps: 12 }] },
      { title: "Marching and balance", note: BALANCE_NOTE, exercises: [{ id: "marching", sets: 2, reps: 10 }, { id: "single-leg-stance", sets: 3, hold: 15 }, { id: "sit-to-stand", sets: 3, reps: 10 }] },
      { title: "Steadier on one leg", note: BALANCE_NOTE, exercises: [{ id: "single-leg-stance", sets: 3, hold: 25 }, { id: "single-heel-raise", sets: 2, reps: 8 }, { id: "marching", sets: 3, reps: 10 }, { id: "toe-raise", sets: 2, reps: 12 }] },
    ],
  },
  {
    id: "pelvic-floor-start", title: "Pelvic floor (Kegel) — first 4 days", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Learn to find, squeeze and hold the pelvic floor, then use it when coughing or lifting (leaking urine, after delivery, before pregnancy).",
    summary: "4 days: breathing and quick flicks, long holds, side-lying and standing, then the Knack and the pelvic floor bridge.",
    nonStudy: true,
    days: [
      { title: "Breath and quick flicks", note: WOMEN_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "kegel-quick-flicks", sets: 2, reps: 8 }] },
      { title: "Hold and count", note: WOMEN_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "kegel-quick-flicks", sets: 2, reps: 10 }, { id: "kegel-hold-and-count", sets: 2, reps: 8, hold: 5 }] },
      { title: "Side-lying and standing", note: WOMEN_NOTE, exercises: [{ id: "kegel-side-lying", sets: 2, reps: 8, hold: 5 }, { id: "kegel-standing", sets: 2, reps: 8, hold: 5 }, { id: "pelvic-tilt", sets: 2, reps: 10 }] },
      { title: "The Knack and the bridge", note: WOMEN_NOTE, exercises: [{ id: "kegel-hold-and-count", sets: 2, reps: 10, hold: 5 }, { id: "the-knack", sets: 2, reps: 6 }, { id: "pelvic-floor-bridge", sets: 2, reps: 8 }] },
    ],
  },
  {
    id: "postnatal-gentle", title: "After delivery — gentle core and pelvic floor", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Rebuild deep core and pelvic floor control after delivery, once the doctor has allowed exercise.",
    summary: "3 days: breathing and pelvic floor, then pelvic tilts and the pelvic floor bridge.",
    nonStudy: true,
    days: [
      { title: "Breath and squeeze", note: WOMEN_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "kegel-hold-and-count", sets: 2, reps: 8, hold: 5 }] },
      { title: "Tilts and side-lying", note: WOMEN_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "pelvic-tilt", sets: 2, reps: 10 }, { id: "kegel-side-lying", sets: 2, reps: 8, hold: 5 }] },
      { title: "Bridge and the Knack", note: WOMEN_NOTE, exercises: [{ id: "kegel-hold-and-count", sets: 2, reps: 10, hold: 5 }, { id: "pelvic-floor-bridge", sets: 2, reps: 8 }, { id: "the-knack", sets: 2, reps: 6 }] },
    ],
  },
  {
    id: "hysterectomy-early", title: "After hysterectomy — early recovery", regions: ["lumbar", "hip"], frequency: "Once or twice a day",
    goal: "Move safely after a hysterectomy: breathing, circulation, gentle hip and trunk movement, then core and pelvic floor only when the surgeon allows.",
    summary: "4 days: breathing and ankle pumps first, then heel slides, seated marching and pelvic tilts. No lifting or straining; every step follows the surgeon's clearance.",
    nonStudy: true,
    days: [
      { title: "Breathing and circulation", note: HYST_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "ankle-pumps", sets: 2, reps: 15 }] },
      { title: "Gentle leg movement", note: HYST_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "ankle-pumps", sets: 2, reps: 15 }, { id: "heel-slide", sets: 2, reps: 8 }] },
      { title: "Sitting and moving", note: HYST_NOTE, exercises: [{ id: "seated-marching", sets: 2, reps: 10 }, { id: "heel-slide", sets: 2, reps: 10 }, { id: "ankle-pumps", sets: 2, reps: 15 }] },
      { title: "Pelvic tilt, if your surgeon allows", note: HYST_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "pelvic-tilt", sets: 2, reps: 8 }, { id: "seated-marching", sets: 2, reps: 10 }] },
    ],
  },
  {
    id: "hysterectomy-strength", title: "Hystera Care — rebuilding strength (camera-checked)", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Rebuild hip, back and core strength for everyday life, only after the surgeon has cleared exercise on the floor. Each movement can be checked by the camera for form.",
    summary: "3 days: knee to chest and supine marching, then the bridge, then the pelvic floor bridge. The optional camera checks your movement and gives gentle cues; your physiotherapist reviews your feedback before the next day opens.",
    nonStudy: true,
    days: [
      { title: "Gentle hips and trunk", note: HYST_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "knee-to-chest", sets: 2, reps: 6 }, { id: "supine-marching", sets: 2, reps: 8 }] },
      { title: "The bridge", note: HYST_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "supine-marching", sets: 2, reps: 10 }, { id: "glute-bridge", sets: 2, reps: 8 }] },
      { title: "Pelvic floor bridge", note: HYST_NOTE, exercises: [{ id: "glute-bridge", sets: 2, reps: 8 }, { id: "pelvic-floor-bridge", sets: 2, reps: 8 }, { id: "knee-to-chest", sets: 2, reps: 6 }] },
    ],
  },
  {
    id: "pelvic-relaxation", title: "Pelvic pain and relaxation: first 4 days", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Soften and lengthen a tight or painful pelvic floor and hips, with slow breathing and gentle positions (no squeezing).",
    summary: "4 days: breathing and relaxation lying, then the happy baby and butterfly, then sitting relaxation and a supported squat.",
    nonStudy: true,
    days: [
      { title: "Breathe and soften", note: PELVIC_RELAX_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "pelvic-floor-relax-lying", sets: 2, reps: 10 }] },
      { title: "Open the hips gently", note: PELVIC_RELAX_NOTE, exercises: [{ id: "pelvic-floor-relax-lying", sets: 2, reps: 10 }, { id: "lying-butterfly", sets: 2, hold: 30 }, { id: "child-pose-rock-back", sets: 2, reps: 8 }] },
      { title: "Happy baby", note: PELVIC_RELAX_NOTE, exercises: [{ id: "pelvic-comfort-breathing", sets: 1, reps: 1 }, { id: "happy-baby", sets: 2, hold: 30 }, { id: "knee-rock", sets: 2, reps: 8 }] },
      { title: "Sitting and squatting softly", note: PELVIC_RELAX_NOTE, exercises: [{ id: "pelvic-floor-relax-sitting", sets: 2, reps: 10 }, { id: "deep-squat-hold", sets: 2, hold: 20 }, { id: "cat-camel", sets: 2, reps: 8 }] },
    ],
  },
  {
    id: "prolapse-support", title: "Pelvic organ prolapse: supervised support, first 4 days", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Learn to manage pressure and support the pelvic floor for suitable early prolapse, with breathing and exhale-on-effort practice.",
    summary: "4 days: breathing and relaxation, then pelvic floor lifts, the Knack and standing up with a breath out. Suitable only for the stage your physiotherapist has assessed.",
    nonStudy: true,
    days: [
      { title: "Breathe and find the muscle", note: PROLAPSE_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "pelvic-floor-lying", sets: 2, reps: 8 }] },
      { title: "Hold and count", note: PROLAPSE_NOTE, exercises: [{ id: "pelvic-floor-relax-lying", sets: 2, reps: 8 }, { id: "kegel-hold-and-count", sets: 2, reps: 8, hold: 5 }] },
      { title: "Use it when you move", note: PROLAPSE_NOTE, exercises: [{ id: "exhale-on-effort-sit-to-stand", sets: 2, reps: 8 }, { id: "the-knack", sets: 2, reps: 6 }] },
      { title: "Bridge and stand", note: PROLAPSE_NOTE, exercises: [{ id: "pelvic-floor-bridge", sets: 2, reps: 8 }, { id: "kegel-standing", sets: 2, reps: 8, hold: 5 }, { id: "exhale-on-effort-sit-to-stand", sets: 2, reps: 8 }] },
    ],
  },
  {
    id: "diastasis-start", title: "Tummy separation (diastasis recti): first 4 days", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Rebuild deep tummy control after pregnancy with breathing, gentle activation and progressive trunk work.",
    summary: "4 days: breathing and belly draw-in, then heel slides and marching, then bridges, then dead bug and bird-dog. Stop any exercise that makes the tummy dome.",
    nonStudy: true,
    days: [
      { title: "Breathe and draw in", note: PELVIC_RELAX_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "belly-draw-in", sets: 2, reps: 8, hold: 5 }] },
      { title: "Slide and march", note: PELVIC_RELAX_NOTE, exercises: [{ id: "belly-draw-in", sets: 2, reps: 8, hold: 5 }, { id: "heel-slide", sets: 2, reps: 8 }, { id: "supine-marching", sets: 2, reps: 8 }] },
      { title: "Bridge", note: PELVIC_RELAX_NOTE, exercises: [{ id: "belly-draw-in", sets: 2, reps: 8, hold: 5 }, { id: "glute-bridge", sets: 2, reps: 8 }, { id: "supine-marching", sets: 2, reps: 10 }] },
      { title: "Dead bug and bird-dog", note: PELVIC_RELAX_NOTE, exercises: [{ id: "belly-draw-in", sets: 2, reps: 8, hold: 5 }, { id: "dead-bug", sets: 2, reps: 6 }, { id: "bird-dog", sets: 2, reps: 6 }] },
    ],
  },
  {
    id: "pregnancy-comfort", title: "Pregnancy: comfort for back and pelvis, first 3 days", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Ease back and pelvic girdle strain with gentle movement in positions that suit pregnancy.",
    summary: "3 days: side-lying and all-fours movement, breathing, then hips and legs standing.",
    nonStudy: true,
    days: [
      { title: "Breathe and move", note: PREGNANCY_NOTE, exercises: [{ id: "cat-camel", sets: 2, reps: 8 }, { id: "kegel-side-lying", sets: 2, reps: 8, hold: 5 }] },
      { title: "Side-lying hips", note: PREGNANCY_NOTE, exercises: [{ id: "clamshell", sets: 2, reps: 10 }, { id: "cat-camel", sets: 2, reps: 8 }, { id: "child-pose-rock-back", sets: 2, reps: 8 }] },
      { title: "Standing strength", note: PREGNANCY_NOTE, exercises: [{ id: "standing-hip-abduction", sets: 2, reps: 10 }, { id: "wall-squat", sets: 2, reps: 8 }, { id: "sit-to-stand", sets: 2, reps: 8 }] },
    ],
  },
  {
    id: "bowel-habits", title: "Constipation and bowel habits: first 3 days", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Easier bowel emptying with posture, breathing and relaxation.",
    summary: "3 days: toilet posture and belly breathing, relaxation, and gentle movement.",
    nonStudy: true,
    days: [
      { title: "Posture and breath", note: SCREEN_NOTE, exercises: [{ id: "toilet-posture-belly-breathing", sets: 1, reps: 10 }, { id: "diaphragmatic-breathing", sets: 2, reps: 8 }] },
      { title: "Relax and stretch", note: SCREEN_NOTE, exercises: [{ id: "pelvic-floor-relax-lying", sets: 2, reps: 10 }, { id: "child-pose-rock-back", sets: 2, reps: 8 }, { id: "knee-to-chest", sets: 2, reps: 6 }] },
      { title: "Add a gentle massage", note: SCREEN_NOTE, exercises: [{ id: "abdominal-self-massage", sets: 1, reps: 1 }, { id: "toilet-posture-belly-breathing", sets: 1, reps: 10 }, { id: "knee-rock", sets: 2, reps: 8 }] },
    ],
  },
  {
    id: "bone-health-start", title: "Menopause and bone health: first 4 days", regions: ["lumbar", "hip"], frequency: "3 times a week",
    goal: "Strength, balance and gentle weight-bearing to protect muscle and bone and lower the risk of falls.",
    summary: "4 days: sit-to-stand and heel work, then squats and steps, then balance, then back extension and bird-dog.",
    nonStudy: true,
    days: [
      { title: "Stand up and heels", note: BONE_NOTE, exercises: [{ id: "sit-to-stand", sets: 2, reps: 8 }, { id: "heel-drops", sets: 2, reps: 10 }] },
      { title: "Squat and step", note: BONE_NOTE, exercises: [{ id: "mini-squat", sets: 2, reps: 8 }, { id: "step-up", sets: 2, reps: 8 }, { id: "heel-drops", sets: 2, reps: 10 }] },
      { title: "Balance", note: BONE_NOTE, exercises: [{ id: "tandem-stance", sets: 2, hold: 20 }, { id: "single-leg-stance", sets: 2, hold: 15 }, { id: "sit-to-stand", sets: 2, reps: 10 }] },
      { title: "Back and hips", note: BONE_NOTE, exercises: [{ id: "prone-back-extension", sets: 2, reps: 8 }, { id: "bird-dog", sets: 2, reps: 6 }, { id: "heel-drops", sets: 2, reps: 10 }] },
    ],
  },
  {
    id: "pcos-fitness", title: "Weight, PCOS and fitness: first 4 days", regions: ["lumbar", "hip"], frequency: "3 times a week",
    goal: "Build steady activity and strength to support metabolic health.",
    summary: "4 days: marching, stands and squats, steps and rows, then a full circuit. Add walking on other days toward 150 minutes a week if your doctor agrees.",
    nonStudy: true,
    days: [
      { title: "March and stand", note: SCREEN_NOTE, exercises: [{ id: "marching", sets: 2, reps: 20 }, { id: "sit-to-stand", sets: 2, reps: 10 }] },
      { title: "Squat and bridge", note: SCREEN_NOTE, exercises: [{ id: "mini-squat", sets: 2, reps: 10 }, { id: "glute-bridge", sets: 2, reps: 10 }, { id: "marching", sets: 2, reps: 20 }] },
      { title: "Steps and row", note: SCREEN_NOTE, exercises: [{ id: "step-up", sets: 2, reps: 10 }, { id: "seated-band-row", sets: 2, reps: 10 }, { id: "sit-to-stand", sets: 2, reps: 10 }] },
      { title: "Circuit", note: SCREEN_NOTE, exercises: [{ id: "goblet-squat", sets: 2, reps: 8 }, { id: "bird-dog", sets: 2, reps: 8 }, { id: "step-up", sets: 2, reps: 10 }, { id: "marching", sets: 2, reps: 20 }] },
    ],
  },
  {
    id: "knee-arthritis-start", title: "Knee arthritis: first 4 days", regions: ["knee", "hip"], frequency: "Once a day",
    goal: "Leg and hip strength, stairs and balance to ease knee pain and improve walking.",
    summary: "4 days: quad sets and leg raises, then sit-to-stand and squats, then steps and hips.",
    nonStudy: true,
    days: [
      { title: "Wake up the thigh", note: SCREEN_NOTE, exercises: [{ id: "quad-set", sets: 2, reps: 10, hold: 5 }, { id: "short-arc-quad", sets: 2, reps: 10 }, { id: "straight-leg-raise", sets: 2, reps: 8 }] },
      { title: "Stand up", note: SCREEN_NOTE, exercises: [{ id: "sit-to-stand", sets: 2, reps: 8 }, { id: "mini-squat", sets: 2, reps: 8 }] },
      { title: "Wall and hips", note: SCREEN_NOTE, exercises: [{ id: "wall-squat", sets: 2, reps: 8 }, { id: "clamshell", sets: 2, reps: 10 }, { id: "terminal-knee-extension", sets: 2, reps: 10 }] },
      { title: "Steps", note: SCREEN_NOTE, exercises: [{ id: "step-up", sets: 2, reps: 8 }, { id: "standing-hip-abduction", sets: 2, reps: 10 }, { id: "sit-to-stand", sets: 2, reps: 10 }] },
    ],
  },
  {
    id: "arm-care-after-breast-surgery", title: "Arm care after breast surgery: first 3 days", regions: ["shoulder"], frequency: "Once or twice a day",
    goal: "Gentle arm and shoulder movement and breathing after breast or lymph node surgery.",
    summary: "3 days: arm pumps and breathing, then pendulum and wand movement, then wall angels. Only as the surgeon or lymphoedema team allows.",
    nonStudy: true,
    days: [
      { title: "Pump and breathe", note: ARM_NOTE, exercises: [{ id: "arm-pumps-raised", sets: 2, reps: 10 }, { id: "diaphragmatic-breathing", sets: 2, reps: 8 }] },
      { title: "Swing and slide", note: ARM_NOTE, exercises: [{ id: "arm-pumps-raised", sets: 2, reps: 10 }, { id: "codman-pendulum", sets: 2, reps: 10 }, { id: "wand-flexion", sets: 2, reps: 8 }] },
      { title: "Reach", note: ARM_NOTE, exercises: [{ id: "wand-flexion", sets: 2, reps: 8 }, { id: "wall-angel", sets: 2, reps: 8 }, { id: "shoulder-blade-squeeze", sets: 2, reps: 8 }] },
    ],
  },
  {
    id: "hands-in-pregnancy", title: "Hands in pregnancy: tingling and numbness, 3 days", regions: ["elbow_hand"], frequency: "Twice a day",
    goal: "Gentle hand and nerve gliding for tingling or numbness, with a neutral wrist at night.",
    summary: "3 days: tendon glides, nerve glides and wrist stretches. Do not force a glide into tingling.",
    nonStudy: true,
    days: [
      { title: "Tendon glides", note: PREGNANCY_NOTE, exercises: [{ id: "tendon-glides", sets: 2, reps: 8 }] },
      { title: "Glides and stretches", note: PREGNANCY_NOTE, exercises: [{ id: "tendon-glides", sets: 2, reps: 8 }, { id: "median-nerve-glide", sets: 2, reps: 6 }, { id: "wrist-flexor-stretch", sets: 2, hold: 20 }] },
      { title: "Stretch both ways", note: PREGNANCY_NOTE, exercises: [{ id: "wrist-flexor-stretch", sets: 2, hold: 20 }, { id: "wrist-extensor-stretch", sets: 2, hold: 20 }, { id: "median-nerve-glide", sets: 2, reps: 6 }] },
    ],
  },
  {
    id: "endometriosis-pain-coping", title: "Endometriosis and pelvic pain: coping and movement, 4 days", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "Pain coping with relaxation, breathing and graded gentle movement.",
    summary: "4 days: breathing and relaxation, hip opening, gentle mobility, then easy marching. Pelvic pain that is new or severe needs medical review.",
    nonStudy: true,
    days: [
      { title: "Breathe and relax", note: PELVIC_RELAX_NOTE, exercises: [{ id: "diaphragmatic-breathing", sets: 2, reps: 8 }, { id: "pelvic-comfort-breathing", sets: 1, reps: 1 }] },
      { title: "Open the hips", note: PELVIC_RELAX_NOTE, exercises: [{ id: "pelvic-floor-relax-lying", sets: 2, reps: 10 }, { id: "lying-butterfly", sets: 2, hold: 30 }, { id: "happy-baby", sets: 2, hold: 30 }] },
      { title: "Gentle mobility", note: PELVIC_RELAX_NOTE, exercises: [{ id: "cat-camel", sets: 2, reps: 8 }, { id: "child-pose-rock-back", sets: 2, reps: 8 }, { id: "knee-rock", sets: 2, reps: 8 }] },
      { title: "Easy activity", note: PELVIC_RELAX_NOTE, exercises: [{ id: "pelvic-floor-relax-sitting", sets: 2, reps: 10 }, { id: "marching", sets: 2, reps: 15 }, { id: "cat-camel", sets: 2, reps: 8 }] },
    ],
  },
  {
    id: "scar-care-start", title: "Caesarean scar care: first 3 days", regions: ["lumbar", "hip"], frequency: "Once a day",
    goal: "After the wound has fully healed and your clinician agrees: gentle scar touch with trunk and hip movement.",
    summary: "3 days: breathing and gentle touch, then tilts and knee-to-chest, then bridges.",
    nonStudy: true,
    days: [
      { title: "Breathe and touch", note: PELVIC_RELAX_NOTE, exercises: [{ id: "scar-gentle-touch", sets: 1, reps: 1 }, { id: "diaphragmatic-breathing", sets: 2, reps: 8 }] },
      { title: "Tilt and fold", note: PELVIC_RELAX_NOTE, exercises: [{ id: "scar-gentle-touch", sets: 1, reps: 1 }, { id: "pelvic-tilt", sets: 2, reps: 8 }, { id: "knee-to-chest", sets: 2, reps: 6 }] },
      { title: "Bridge", note: PELVIC_RELAX_NOTE, exercises: [{ id: "scar-gentle-touch", sets: 1, reps: 1 }, { id: "glute-bridge", sets: 2, reps: 8 }, { id: "belly-draw-in", sets: 2, reps: 8, hold: 5 }] },
    ],
  },
  {
    id: "women-movement-screen", title: "Women's movement screen (camera)", regions: ["lumbar", "hip"], frequency: "Day 1 and 3 are the screen; day 2 is practice",
    goal: "A short camera-checked screen of trunk and hip control for women: bridge, bird-dog and curl-up. Measures limb angles, hold time and compensation; compare day 1 with day 3.",
    summary: "3 days with the same three movements. The camera reads limb angles, hold time and compensation from the side or feet; it cannot see the pelvic floor or the deep abdominal muscles, so use it together with your hands-on assessment.",
    nonStudy: true,
    days: [
      { title: "Baseline screen", note: WOMEN_NOTE, exercises: [{ id: "glute-bridge", sets: 2, reps: 8 }, { id: "bird-dog", sets: 2, reps: 6 }, { id: "mcgill-curl-up", sets: 2, reps: 6, hold: 5 }] },
      { title: "Practise gently", note: WOMEN_NOTE, exercises: [{ id: "glute-bridge", sets: 2, reps: 8 }, { id: "bird-dog", sets: 2, reps: 6 }] },
      { title: "Re-screen", note: WOMEN_NOTE, exercises: [{ id: "glute-bridge", sets: 2, reps: 8 }, { id: "bird-dog", sets: 2, reps: 6 }, { id: "mcgill-curl-up", sets: 2, reps: 6, hold: 5 }] },
    ],
  },
];
