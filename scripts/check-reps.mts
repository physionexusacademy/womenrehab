// Synthetic check of the repetition counter against the camera specs of the women's exercises: it plays an invented, noisy movement of a known number of
// repetitions (different speeds, a lazier range, drift in the start) through the counter configured exactly as the spec says, and fails if the count is wrong.
// This tests the counting logic only. It does NOT test the pose model or real people: that needs recordings.
import { RepCounter } from "../src/lib/formcheck/reps.ts";
import { CAMERA_SPECS } from "../src/lib/formcheck/specs.ts";

const IDS = ["heel-slide", "seated-marching", "sit-to-stand", "exhale-on-effort-sit-to-stand", "mini-squat", "arm-pumps-raised", "happy-baby", "knee-to-chest", "glute-bridge", "supine-marching"];
let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());

function run(id: string, reps: number, speedMs: number, rangeFrac: number, noiseSd: number, drift: number) {
  const spec = CAMERA_SPECS.find((s) => s.id === id)!;
  const p = spec.primary;
  const counter = new RepCounter({ rest: 0, target: p.target, holdMs: p.holdMs });
  const hz = 30, dt = 1000 / hz;
  let t = 0, last = counter.state();
  const sign = Math.sign(p.target);
  const amp = Math.abs(p.target) * rangeFrac;
  for (let r = 0; r < reps; r++) {
    const total = speedMs * 2 + (p.holdMs ?? 0);
    for (let u = 0; u < total; u += dt) {
      let ph: number;
      if (u < speedMs) ph = u / speedMs;
      else if (u < speedMs + (p.holdMs ?? 0)) ph = 1;
      else ph = 1 - (u - speedMs - (p.holdMs ?? 0)) / speedMs;
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * ph);
      const v = sign * amp * eased + drift * r + gauss() * noiseSd;
      last = counter.push(v, (t += dt));
    }
    for (let u = 0; u < 600; u += dt) last = counter.push(drift * (r + 1) + gauss() * noiseSd, (t += dt)); // rest between reps
  }
  return last.reps;
}

let bad = 0;
for (const id of IDS) {
  const spec = CAMERA_SPECS.find((s) => s.id === id);
  if (!spec || spec.primary.mode !== "reps") { console.log(`${id}: no rep spec`); continue; }
  const noise = Math.abs(spec.primary.target) * 0.04;
  const cases: [string, number, number, number, number, number][] = [
    ["normal", 8, 1400, 1.0, noise, 0],
    ["quick", 8, 800, 1.0, noise, 0],
    ["slow", 6, 2400, 1.0, noise, 0],
    ["shallow (70% range)", 8, 1400, 0.7, noise, 0],
    ["start drifts", 8, 1400, 1.0, noise, Math.abs(spec.primary.target) * 0.02],
  ];
  for (const [name, n, ms, rf, nz, dr] of cases) {
    const got = run(id, n, ms, rf, nz, dr);
    const ok = got === n;
    if (!ok) bad++;
    console.log(`${ok ? "ok  " : "FAIL"} ${id.padEnd(30)} ${name.padEnd(22)} expected ${n}, counted ${got}`);
  }
}
console.log(bad ? `\n${bad} case(s) counted wrongly` : "\nAll synthetic cases counted correctly");
process.exit(bad ? 1 : 0);
