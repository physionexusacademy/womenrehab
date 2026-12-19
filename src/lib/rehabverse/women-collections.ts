/**
 * The exercise library, arranged for women: collections that a woman (or her physiotherapist) thinks in, built from the 3D library.
 * Every id must exist in the library (checked by validate:rehabverse-library). These are browsing groups, not prescriptions:
 * the physiotherapist chooses and approves each woman's programme, and after surgery the surgeon decides when each step may start.
 */
export type Bi = { en: string; ru: string };
export type WomenCollection = { id: string; label: Bi; blurb: Bi; ids: string[] };

export const WOMEN_COLLECTIONS: WomenCollection[] = [
  {
    id: "hysterectomy", label: { en: "After hysterectomy", ru: "Hysterectomy ke baad" },
    blurb: { en: "Gentle steps for recovery after a hysterectomy, from breathing and circulation to hips, trunk and pelvic floor. Your surgeon decides when each step may start.", ru: "Hysterectomy ke baad recovery ke naram qadam: saans aur circulation se le kar hips, trunk aur pelvic floor tak. Har qadam kab shuru ho, ye surgeon tay karta hai." },
    ids: ["diaphragmatic-breathing", "ankle-pumps", "heel-slide", "seated-marching", "pelvic-tilt", "knee-to-chest", "supine-marching", "glute-bridge", "pelvic-floor-bridge", "pelvic-floor-lying", "kegel-quick-flicks", "clamshell", "sit-to-stand"],
  },
  {
    id: "pelvic-floor", label: { en: "Pelvic floor", ru: "Pelvic floor" },
    blurb: { en: "Learn to find, squeeze and relax the pelvic floor, then use it in daily life. Helps with leaking, heaviness and support after surgery or delivery.", ru: "Pelvic floor ko dhoondna, squeeze karna aur dheela chhodna seekhein, phir rozmarra zindagi mein istemal karein. Ristay, bhaari pan aur surgery ya delivery ke baad sahara dene mein madadgar." },
    ids: ["kegel-quick-flicks", "kegel-hold-and-count", "kegel-side-lying", "kegel-standing", "the-knack", "pelvic-floor-lying", "pelvic-floor-sitting", "pelvic-floor-bridge", "pelvic-tilt", "diaphragmatic-breathing", "adductor-ball-squeeze", "child-pose-rock-back", "deep-squat-hold"],
  },
  {
    id: "core-back", label: { en: "Core and back", ru: "Core aur kamar" },
    blurb: { en: "Deep tummy and back support for lifting children, housework and walking comfortably.", ru: "Bachon ko uthane, ghar ke kaam aur aaram se chalne ke liye gehre pait aur kamar ka sahara." },
    ids: ["pelvic-tilt", "knee-rock", "knee-to-chest", "double-knees-to-chest", "glute-bridge", "bridge-march", "supine-marching", "dead-bug", "bird-dog", "mcgill-curl-up", "cat-camel", "prone-on-elbows", "child-pose-rock-back"],
  },
  {
    id: "hips-legs", label: { en: "Hips and legs", ru: "Kulhe aur taangein" },
    blurb: { en: "Strength and ease for getting up, climbing stairs and standing without tiring.", ru: "Uthne, seedhiyan chadhne aur thakay baghair khare rehne ke liye taqat aur aasani." },
    ids: ["clamshell", "sidelying-hip-abduction", "standing-hip-abduction", "adductor-ball-squeeze", "glute-bridge", "hip-hinge", "sit-to-stand", "mini-squat", "heel-slide", "ankle-pumps", "marching", "standing-weight-shift"],
  },
  {
    id: "calm", label: { en: "Breathing and relaxing", ru: "Saans aur sukoon" },
    blurb: { en: "Slow breathing and soft movements that settle the body, ease tension and help sleep.", ru: "Aahista saans aur naram harkatein jo jism ko sukoon deti hain, tanao kam karti aur neend mein madad deti hain." },
    ids: ["diaphragmatic-breathing", "pursed-lip-breathing", "thoracic-expansion-arm-raise", "child-pose-rock-back", "cat-camel", "open-book", "knee-rock"],
  },
  {
    id: "pregnancy", label: { en: "Pregnancy and after delivery", ru: "Hamal aur delivery ke baad" },
    blurb: { en: "Pelvic floor, back and hip exercises for before pregnancy, during pregnancy and after delivery. Your physiotherapist and doctor choose what is right for each stage.", ru: "Hamal se pehle, dauran aur delivery ke baad ke liye pelvic floor, kamar aur hips ki exercises. Har marhale ke liye kya theek hai, ye aap ke physiotherapist aur doctor tay karte hain." },
    ids: ["kegel-quick-flicks", "kegel-hold-and-count", "kegel-side-lying", "kegel-standing", "the-knack", "pelvic-floor-bridge", "pelvic-tilt", "cat-camel", "diaphragmatic-breathing", "glute-bridge", "clamshell", "child-pose-rock-back", "sit-to-stand", "deep-squat-hold"],
  },
];

/** Every exercise in any women's collection (the library opens on this). */
export const WOMEN_ALL_IDS: string[] = [...new Set(WOMEN_COLLECTIONS.flatMap((c) => c.ids))];
