/**
 * The exercise library, arranged for women: collections that a woman (or her physiotherapist) thinks in, built from the 3D library.
 * Every id must exist in the library (checked by `npm run check:content`). These are browsing groups, not prescriptions:
 * the physiotherapist chooses and approves each woman's programme, and after surgery the surgeon decides when each step may start.
 * `caution`: a line shown with the collection. Squeezing (Kegel) exercises are for a weak or poorly supported pelvic floor; they are not right for everyone.
 */
export type Bi = { en: string; ru: string };
export type WomenCollection = { id: string; label: Bi; blurb: Bi; caution?: Bi; ids: string[] };

const ASSESS_FIRST: Bi = {
  en: "Squeezing (Kegel) exercises suit a weak pelvic floor. If you have pelvic pain, pain with intercourse or trouble emptying your bladder or bowel, do not start squeezing on your own: ask your physiotherapist first, because relaxation exercises may suit you better.",
  ru: "Squeeze (Kegel) exercises kamzor pelvic floor ke liye hain. Agar pelvic dard, ta'alluq mein dard, ya peshab/pakhana nikalne mein mushkil ho to khud squeeze shuru na karein: pehle physiotherapist se poochein, kyunke aap ke liye relaxation exercises behtar ho sakti hain.",
};

export const WOMEN_COLLECTIONS: WomenCollection[] = [
  {
    id: "hysterectomy", label: { en: "After hysterectomy", ru: "Hysterectomy ke baad" },
    blurb: { en: "Gentle steps for recovery after a hysterectomy, from breathing and circulation to hips, trunk and pelvic floor. Your surgeon decides when each step may start.", ru: "Hysterectomy ke baad recovery ke naram qadam: saans aur circulation se le kar hips, trunk aur pelvic floor tak. Har qadam kab shuru ho, ye surgeon tay karta hai." },
    ids: ["diaphragmatic-breathing", "ankle-pumps", "heel-slide", "seated-marching", "pelvic-tilt", "knee-to-chest", "supine-marching", "belly-draw-in", "glute-bridge", "pelvic-floor-bridge", "pelvic-floor-lying", "kegel-quick-flicks", "clamshell", "sit-to-stand", "exhale-on-effort-sit-to-stand"],
  },
  {
    id: "pelvic-floor", label: { en: "Pelvic floor strength", ru: "Pelvic floor ki taaqat" },
    blurb: { en: "Learn to find, squeeze and relax the pelvic floor, then use it in daily life. Helps with leaking, heaviness and support after surgery or delivery.", ru: "Pelvic floor ko dhoondna, squeeze karna aur dheela chhodna seekhein, phir rozmarra zindagi mein istemal karein. Ristay, bhaari pan aur surgery ya delivery ke baad sahara dene mein madadgar." },
    caution: ASSESS_FIRST,
    ids: ["kegel-quick-flicks", "kegel-hold-and-count", "kegel-side-lying", "kegel-standing", "the-knack", "pelvic-floor-lying", "pelvic-floor-sitting", "pelvic-floor-bridge", "exhale-on-effort-sit-to-stand", "pelvic-tilt", "diaphragmatic-breathing", "adductor-ball-squeeze"],
  },
  {
    id: "pelvic-relax", label: { en: "Pelvic pain and relaxation", ru: "Pelvic dard aur dheela karna" },
    blurb: { en: "Soften and lengthen a tight or painful pelvic floor and hips with slow breathing and gentle positions. No squeezing.", ru: "Tight ya dardnaak pelvic floor aur kulhon ko aahista saans aur naram positions se dheela karein. Squeeze nahi." },
    caution: { en: "Pelvic pain that is new, severe or unexplained, or pain with intercourse, needs a medical and physiotherapy assessment. These exercises support that care; they do not replace it.", ru: "Naya, shadeed ya be-wajah pelvic dard, ya ta'alluq mein dard ke liye medical aur physiotherapy assessment zaroori hai. Ye exercises us ka saath deti hain, uski jagah nahi." },
    ids: ["pelvic-floor-relax-lying", "pelvic-floor-relax-sitting", "pelvic-comfort-breathing", "diaphragmatic-breathing", "happy-baby", "lying-butterfly", "child-pose-rock-back", "deep-squat-hold", "cat-camel", "knee-rock", "figure-4-stretch"],
  },
  {
    id: "bowel", label: { en: "Bowel habits", ru: "Pakhane ki aadat" },
    blurb: { en: "Posture and breathing that help the bowel empty without straining.", ru: "Aisi posture aur saans jo bina zor lagaye pakhana nikalne mein madad karein." },
    caution: { en: "Blood in the stool, unexplained weight loss, or a lasting change in bowel habit needs a doctor first.", ru: "Pakhane mein khoon, be-wajah wazan kam hona, ya aadat mein lambi tabdeeli ho to pehle doctor ko dikhayein." },
    ids: ["toilet-posture-belly-breathing", "abdominal-self-massage", "diaphragmatic-breathing", "pelvic-floor-relax-lying", "child-pose-rock-back", "knee-to-chest", "knee-rock"],
  },
  {
    id: "scar", label: { en: "Caesarean and scar care", ru: "Caesarean aur scar ki dekh-bhal" },
    blurb: { en: "Gentle scar touch and mobility after the wound has fully healed, with trunk and hip movement.", ru: "Zakhm poori tarah bharne ke baad scar ka naram chhuna aur harkat, saath trunk aur kulhon ki harkat." },
    caution: { en: "Never touch or massage an open, infected or unhealed wound. Fever, more redness, discharge or growing pain needs medical review.", ru: "Khule, infected ya na bhare zakhm ko kabhi na chhuein. Bukhar, zyada laali, discharge ya barhta dard ho to medical review karwayein." },
    ids: ["scar-gentle-touch", "diaphragmatic-breathing", "pelvic-tilt", "knee-to-chest", "glute-bridge", "belly-draw-in"],
  },
  {
    id: "core-back", label: { en: "Core and back", ru: "Core aur kamar" },
    blurb: { en: "Deep tummy and back support for lifting children, housework and walking comfortably.", ru: "Bachon ko uthane, ghar ke kaam aur aaram se chalne ke liye gehre pait aur kamar ka sahara." },
    ids: ["belly-draw-in", "pelvic-tilt", "knee-rock", "knee-to-chest", "double-knees-to-chest", "glute-bridge", "bridge-march", "supine-marching", "dead-bug", "bird-dog", "mcgill-curl-up", "cat-camel", "prone-on-elbows", "child-pose-rock-back"],
  },
  {
    id: "diastasis", label: { en: "Tummy separation (diastasis recti)", ru: "Pait ka alag hona (diastasis recti)" },
    blurb: { en: "Gentle, progressive tummy and trunk work after pregnancy, with breathing and pressure control.", ru: "Hamal ke baad naram, tadreeji pait aur trunk ka kaam, saans aur dabao ke control ke saath." },
    caution: { en: "If your tummy domes or coning appears along the middle, or you feel pressure or pain, stop that exercise and tell your physiotherapist.", ru: "Agar pait beech se ubhre, ya dabao ya dard ho to woh exercise rok dein aur physiotherapist ko batayein." },
    ids: ["diaphragmatic-breathing", "belly-draw-in", "heel-slide", "supine-marching", "glute-bridge", "dead-bug", "bird-dog", "front-plank", "exhale-on-effort-sit-to-stand"],
  },
  {
    id: "hips-legs", label: { en: "Hips and legs", ru: "Kulhe aur taangein" },
    blurb: { en: "Strength and ease for getting up, climbing stairs and standing without tiring.", ru: "Uthne, seedhiyan chadhne aur thakay baghair khare rehne ke liye taqat aur aasani." },
    ids: ["clamshell", "sidelying-hip-abduction", "standing-hip-abduction", "adductor-ball-squeeze", "glute-bridge", "hip-hinge", "sit-to-stand", "mini-squat", "heel-slide", "ankle-pumps", "marching", "standing-weight-shift"],
  },
  {
    id: "bones", label: { en: "Menopause and bone health", ru: "Menopause aur haddiyon ki sehat" },
    blurb: { en: "Strength, balance and gentle weight-bearing to protect muscle and bone and lower the risk of falls.", ru: "Muscle aur haddi bachane aur girne ka khatra kam karne ke liye taqat, balance aur halka bojh." },
    caution: { en: "If you have had a spinal fracture or have very high fracture risk, avoid bending forward under load and high-impact moves unless your clinician clears them.", ru: "Agar reerh ki haddi toot chuki ho ya fracture ka khatra bohat zyada ho to clinician ki ijazat tak bojh ke saath aage jhukna aur zor wali harkatein na karein." },
    ids: ["heel-drops", "double-heel-raise", "sit-to-stand", "mini-squat", "step-up", "wall-squat", "prone-back-extension", "bird-dog", "standing-hip-extension", "single-leg-stance", "tandem-stance", "seated-band-row", "marching"],
  },
  {
    id: "metabolic", label: { en: "Weight, PCOS and fitness", ru: "Wazan, PCOS aur fitness" },
    blurb: { en: "Strength and activity that support metabolic health. Aim for steady, enjoyable activity on most days and strength work on two days a week.", ru: "Metabolic sehat ke liye taqat aur harkat. Aksar dinon mein musalsal, pasandeeda harkat aur hafte mein do din strength ka maqsad rakhein." },
    caution: { en: "Exercise helps PCOS and metabolic health but does not cure it. Keep seeing your doctor.", ru: "Exercise PCOS aur metabolic sehat mein madad karti hai magar ilaaj nahi. Doctor se milte rahein." },
    ids: ["marching", "step-up", "sit-to-stand", "mini-squat", "goblet-squat", "glute-bridge", "seated-band-row", "bird-dog", "reverse-lunge"],
  },
  {
    id: "knee", label: { en: "Knee arthritis", ru: "Ghutne ka arthritis" },
    blurb: { en: "Leg and hip strength, stairs and balance to ease knee pain and improve walking.", ru: "Ghutne ke dard mein aasani aur chalne mein behtari ke liye taangon aur kulhon ki taqat, seedhiyan aur balance." },
    ids: ["quad-set", "short-arc-quad", "straight-leg-raise", "terminal-knee-extension", "sit-to-stand", "mini-squat", "wall-squat", "step-up", "clamshell", "standing-hip-abduction"],
  },
  {
    id: "arm-care", label: { en: "Arm care after breast surgery", ru: "Breast surgery ke baad bazu ki dekh-bhal" },
    blurb: { en: "Gentle arm and shoulder movement and breathing after breast or lymph node surgery, as your surgeon or lymphoedema team allows.", ru: "Breast ya lymph node surgery ke baad surgeon ya lymphoedema team ki ijazat se naram bazu aur kandhe ki harkat aur saans." },
    caution: { en: "New rapid swelling, redness, warmth, fever or sudden arm pain needs medical review the same day.", ru: "Achanak sooj, laali, garmi, bukhar ya bazu mein tez dard ho to usi din medical review karwayein." },
    ids: ["arm-pumps-raised", "diaphragmatic-breathing", "codman-pendulum", "wand-flexion", "wall-angel", "shoulder-blade-squeeze", "grip-squeeze"],
  },
  {
    id: "hands", label: { en: "Hands in pregnancy", ru: "Hamal mein haath" },
    blurb: { en: "Gentle hand and nerve gliding for tingling or numbness in the hands, with a neutral wrist at night.", ru: "Haathon mein jhunjhuni ya sunn-pan ke liye naram hand aur nerve gliding, raat ko wrist seedhi rakh kar." },
    caution: { en: "Do not force a glide into tingling. Constant numbness, weakness or severe pain needs prompt assessment.", ru: "Jhunjhuni mein zabardasti glide na karein. Musalsal sunn-pan, kamzori ya shadeed dard ho to jaldi assessment karwayein." },
    ids: ["tendon-glides", "median-nerve-glide", "wrist-flexor-stretch", "wrist-extensor-stretch", "forearm-rotation"],
  },
  {
    id: "calm", label: { en: "Breathing and relaxing", ru: "Saans aur sukoon" },
    blurb: { en: "Slow breathing and soft movements that settle the body, ease tension and help sleep.", ru: "Aahista saans aur naram harkatein jo jism ko sukoon deti hain, tanao kam karti aur neend mein madad deti hain." },
    ids: ["diaphragmatic-breathing", "pursed-lip-breathing", "thoracic-expansion-arm-raise", "child-pose-rock-back", "cat-camel", "open-book", "knee-rock", "pelvic-floor-relax-lying"],
  },
  {
    id: "pregnancy", label: { en: "Pregnancy and after delivery", ru: "Hamal aur delivery ke baad" },
    blurb: { en: "Pelvic floor, back and hip exercises for before pregnancy, during pregnancy and after delivery. Your physiotherapist and doctor choose what is right for each stage.", ru: "Hamal se pehle, dauran aur delivery ke baad ke liye pelvic floor, kamar aur hips ki exercises. Har marhale ke liye kya theek hai, ye aap ke physiotherapist aur doctor tay karte hain." },
    caution: ASSESS_FIRST,
    ids: ["kegel-quick-flicks", "kegel-hold-and-count", "kegel-side-lying", "kegel-standing", "the-knack", "pelvic-floor-bridge", "pelvic-tilt", "cat-camel", "diaphragmatic-breathing", "belly-draw-in", "glute-bridge", "clamshell", "child-pose-rock-back", "sit-to-stand", "deep-squat-hold"],
  },
];

/** Every exercise in any women's collection (the library opens on this). */
export const WOMEN_ALL_IDS: string[] = [...new Set(WOMEN_COLLECTIONS.flatMap((c) => c.ids))];
