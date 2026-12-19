import { CERVICAL_SPECS } from "./specs-cervical.ts";
import { LUMBAR_SPECS } from "./specs-lumbar.ts";
import { THORACIC_SPECS } from "./specs-thoracic.ts";
import { WOMEN_SPECS } from "./specs-women.ts";
import type { CameraSpec } from "./spec-types.ts";

/** All camera specifications: the neck and back ones, then the women's health exercises (hips, knees and arm). */
export const CAMERA_SPECS: CameraSpec[] = [...CERVICAL_SPECS, ...THORACIC_SPECS, ...LUMBAR_SPECS, ...WOMEN_SPECS];

export const specFor = (id: string): CameraSpec | undefined => CAMERA_SPECS.find((spec) => spec.id === id);
