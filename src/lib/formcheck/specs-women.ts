import type { CameraSpec, JointCover } from "./spec-types.ts";
import { CUE, LYING_SIDE, SIDE_STANDING, joint } from "./spec-parts.ts";
import { LUMBAR_SPECS } from "./specs-lumbar.ts";
import type { Bi } from "./types.ts";

/**
 * Camera specifications for the women's health exercises that a phone camera can follow: a count, a timer and a position cue from the person's own start
 * position. Same rules as every other spec: the numbers are PROVISIONAL starting values taken from each exercise's own 3D demonstration, and no angle is shown
 * to a patient until its movement type has passed validation (see movement-types.ts, VALIDATED_TYPES).
 *
 * What the camera cannot do for these exercises is stated in each spec's `limits`: it cannot see a pelvic floor squeeze or relaxation, a tilting pelvis or the
 * deep tummy muscles. Those exercises (Kegels, relaxation, breathing, belly draw-in) have no camera check on purpose; the patient notes them in her own log.
 */
const OTHER_LIMB: JointCover[] = [
  { joint: "hip:o", axes: ["flex"], role: "mover", coverage: "not_measurable", why: "The far leg is hidden behind the near one in a side view; it is assumed to move like the near leg." },
  { joint: "knee:o", axes: ["flex"], role: "mover", coverage: "not_measurable", why: "The far leg is hidden behind the near one in a side view; it is assumed to move like the near leg." },
];
const LIMITS = (en: string, ru: string): Bi => ({ en, ru });

const HEEL_SLIDE: CameraSpec = {
  id: "heel-slide", region: "knee", tier: "B", posture: "supine", feasibility: "to-confirm", sided: true,
  placement: LYING_SIDE,
  need: ["tested:shoulder", "tested:hip", "tested:knee", "tested:ankle"],
  metrics: [joint("knee_angle", "tested:hip", "tested:knee", "tested:ankle"), joint("hip_angle", "tested:shoulder", "tested:hip", "tested:knee")],
  primary: { metric: "knee_angle", mode: "reps", reference: "baseline", rest: 0, target: -70, holdMs: 500 },
  joints: [
    { joint: "knee", axes: ["flex"], role: "mover", coverage: "measured", metric: "knee_angle", why: "Hip-knee-ankle angle of the sliding leg (the phone goes on that side)." },
    { joint: "hip", axes: ["flex"], role: "mover", coverage: "measured", metric: "hip_angle", why: "The angle between the trunk and the thigh of the sliding leg." },
    { joint: "ankle", axes: ["flex"], role: "mover", coverage: "not_measurable", why: "The foot's own angle is not read; the heel stays on the mat." },
    OTHER_LIMB[0],
  ],
  cues: [{ id: "heel-slide-enough", metric: "knee_angle", when: "change_over", value: 110, forMs: 300, text: CUE.enoughRange }],
  provisional: true,
  limits: LIMITS("Counts the heel slides and times the hold of the bent knee. It cannot see a tilting pelvis or the deep tummy muscles.", "Heel slide ki ginti aur mura hua ghutna kitni der raha. Pelvis ka tilt ya gehre pait ke muscles nahi dekh sakta."),
};

const SEATED_MARCHING: CameraSpec = {
  id: "seated-marching", region: "hip", tier: "A", posture: "seated", feasibility: "standard", sided: true,
  placement: SIDE_STANDING,
  need: ["tested:shoulder", "tested:hip", "tested:knee", "tested:ankle"],
  metrics: [joint("hip_angle", "tested:shoulder", "tested:hip", "tested:knee"), joint("knee_angle", "tested:hip", "tested:knee", "tested:ankle")],
  primary: { metric: "hip_angle", mode: "reps", reference: "baseline", rest: 0, target: -15, holdMs: 800 },
  joints: [
    { joint: "hip", axes: ["flex"], role: "mover", coverage: "measured", metric: "hip_angle", why: "The angle between the trunk and the thigh of the marching leg: the knee lifting towards the chest." },
    { joint: "knee", axes: ["flex"], role: "watch", coverage: "measured", metric: "knee_angle", why: "The knee stays bent about the same while the thigh lifts." },
    OTHER_LIMB[0],
  ],
  cues: [{ id: "seated-marching-enough", metric: "hip_angle", when: "change_over", value: 45, forMs: 300, text: CUE.enoughRange }],
  provisional: true,
  limits: LIMITS("Counts each lift of the knee. It cannot see whether the pelvis tilts or the tummy muscles stay quiet.", "Har baar ghutna uthne ki ginti. Pelvis ka tilt ya pait ke muscles ka kaam nahi dekh sakta."),
};

const sitToStand = (id: string): CameraSpec => ({
  id, region: "hip", tier: "A", posture: "standing", feasibility: "standard", sided: false,
  placement: SIDE_STANDING,
  need: ["near:shoulder", "near:hip", "near:knee", "near:ankle"],
  metrics: [joint("hip_angle", "near:shoulder", "near:hip", "near:knee"), joint("knee_angle", "near:hip", "near:knee", "near:ankle")],
  primary: { metric: "hip_angle", mode: "reps", reference: "baseline", rest: 0, target: 55, holdMs: 500 },
  joints: [
    { joint: "hip", axes: ["flex"], role: "mover", coverage: "measured", metric: "hip_angle", why: "The angle between the trunk and the thigh, from sitting to standing tall." },
    { joint: "knee", axes: ["flex"], role: "mover", coverage: "measured", metric: "knee_angle", why: "Hip-knee-ankle angle on the near side: the knee straightening as you stand." },
    { joint: "trunk", axes: ["flex"], role: "watch", coverage: "tracked", metric: "hip_angle", why: "The forward lean at the start shows in the hip angle." },
    OTHER_LIMB[0],
    OTHER_LIMB[1],
  ],
  cues: [{ id: `${id}-knees-straight`, metric: "knee_angle", when: "change_over", value: 100, forMs: 400, text: CUE.enoughRange }],
  provisional: true,
  limits: LIMITS("Counts each stand. Start sitting with your side to the phone. It cannot see your breathing or whether you are holding your breath or bearing down.", "Har baar khare hone ki ginti. Phone ki taraf side karke baith kar shuru karein. Aap ki saans ya saans rokna ya neeche zor lagana nahi dekh sakta."),
});

const MINI_SQUAT: CameraSpec = {
  id: "mini-squat", region: "knee", tier: "A", posture: "standing", feasibility: "standard", sided: false,
  placement: SIDE_STANDING,
  need: ["near:shoulder", "near:hip", "near:knee", "near:ankle"],
  metrics: [joint("knee_angle", "near:hip", "near:knee", "near:ankle"), joint("hip_angle", "near:shoulder", "near:hip", "near:knee")],
  primary: { metric: "knee_angle", mode: "reps", reference: "baseline", rest: 0, target: -35, holdMs: 500 },
  joints: [
    { joint: "knee", axes: ["flex"], role: "mover", coverage: "measured", metric: "knee_angle", why: "Hip-knee-ankle angle on the near side: the knee bending as you squat." },
    { joint: "hip", axes: ["flex"], role: "mover", coverage: "measured", metric: "hip_angle", why: "The angle between the trunk and the thigh." },
    { joint: "ankle", axes: ["flex"], role: "mover", coverage: "not_measurable", why: "The ankle's own angle is not read." },
    OTHER_LIMB[0],
    OTHER_LIMB[1],
  ],
  cues: [{ id: "mini-squat-enough", metric: "knee_angle", when: "change_over", value: 80, forMs: 300, text: CUE.enoughRange }],
  provisional: true,
  limits: LIMITS("Counts each squat and times the hold. It cannot see the knees falling in; a second look from the front is not part of this check.", "Har squat ki ginti aur hold ka waqt. Ghutnon ka andar girna nahi dekh sakta; samne se doosra jaiza is check mein shamil nahi."),
};

const DEEP_SQUAT: CameraSpec = {
  id: "deep-squat-hold", region: "hip", tier: "A", posture: "standing", feasibility: "standard", sided: false,
  placement: SIDE_STANDING,
  need: ["near:shoulder", "near:hip", "near:knee", "near:ankle"],
  metrics: [joint("knee_angle", "near:hip", "near:knee", "near:ankle"), joint("hip_angle", "near:shoulder", "near:hip", "near:knee")],
  primary: { metric: "knee_angle", mode: "hold-reach", reference: "baseline", rest: 0, target: -90 },
  joints: [
    { joint: "knee", axes: ["flex"], role: "mover", coverage: "measured", metric: "knee_angle", why: "Hip-knee-ankle angle on the near side: how deep the squat is." },
    { joint: "hip", axes: ["flex"], role: "mover", coverage: "measured", metric: "hip_angle", why: "The angle between the trunk and the thigh." },
    OTHER_LIMB[0],
    OTHER_LIMB[1],
  ],
  cues: [{ id: "deep-squat-enough", metric: "knee_angle", when: "change_over", value: 140, forMs: 300, text: CUE.enoughRange }],
  provisional: true,
  limits: LIMITS("Times how long you stay in the deep squat. Use a support and only go as low as is comfortable. It cannot see whether your pelvic floor is relaxed.", "Gehre squat mein kitni der rahe yeh naapta hai. Sahara istemal karein aur sirf utna neeche jayein jitna aaram se ho. Pelvic floor dheela hai ya nahi nahi dekh sakta."),
};

const ARM_PUMPS: CameraSpec = {
  id: "arm-pumps-raised", region: "arm", tier: "B", posture: "supine", feasibility: "to-confirm", sided: true,
  placement: LYING_SIDE,
  need: ["tested:shoulder", "tested:elbow", "tested:wrist"],
  metrics: [joint("elbow_angle", "tested:shoulder", "tested:elbow", "tested:wrist")],
  primary: { metric: "elbow_angle", mode: "reps", reference: "baseline", rest: 0, target: -70, holdMs: 300 },
  joints: [
    { joint: "elbow", axes: ["flex"], role: "mover", coverage: "measured", metric: "elbow_angle", why: "Shoulder-elbow-wrist angle of the working arm (the phone goes on that side)." },
    { joint: "hand", axes: ["flex"], role: "mover", coverage: "not_measurable", why: "Opening and closing the hand is too small to read." },
    { joint: "shoulder", axes: ["flex"], role: "watch", coverage: "not_measurable", why: "The arm rests on pillows; the shoulder is not scored." },
  ],
  cues: [{ id: "arm-pumps-slow", metric: "elbow_angle", when: "change_over", value: 130, forMs: 300, text: CUE.enoughRange }],
  provisional: true,
  limits: LIMITS("Counts each elbow bend. It cannot see swelling, or how the hand opens and closes.", "Har baar kohni mudne ki ginti. Sooj ya haath ka khulna band hona nahi dekh sakta."),
};

const DOUBLE_KNEES = LUMBAR_SPECS.find((spec) => spec.id === "double-knees-to-chest")!;
/** The happy baby stretch is read like the double knees to chest: the camera times the hold of the hips folded up; the knees falling wide is not visible from the side. */
const HAPPY_BABY: CameraSpec = {
  ...DOUBLE_KNEES,
  id: "happy-baby",
  region: "hip",
  cues: DOUBLE_KNEES.cues.map((cue) => ({ ...cue, id: cue.id.replace("double-knees-", "happy-baby-") })),
  limits: LIMITS("Times how long the hips stay folded up with the hands on the feet. It cannot see how wide the knees fall or whether the pelvic floor is relaxed.", "Kulhe kitni der mude rahe aur haath paon par rahe yeh naapta hai. Ghutne kitne chorray hue ya pelvic floor dheela hai ya nahi nahi dekh sakta."),
};

export const WOMEN_SPECS: CameraSpec[] = [HEEL_SLIDE, SEATED_MARCHING, sitToStand("sit-to-stand"), sitToStand("exhale-on-effort-sit-to-stand"), MINI_SQUAT, DEEP_SQUAT, ARM_PUMPS, HAPPY_BABY];
