"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Send, ShieldCheck } from "lucide-react";
import { submitAssessmentAction } from "@/app/rehabverse/actions";
import type { IntakeResult } from "@/app/rehabverse/actions";
import { INTAKE_DURATION, INTAKE_ONSET, INTAKE_RED_FLAGS, PAIN_WORDS } from "@/lib/rehabverse/intake";
import { SURGERY_SINCE, SURGERY_TYPES, WOMEN_STAGES, womenLine, type WomenState } from "@/lib/rehabverse/women-intake";
import { CONCERNS, CONDITIONS, GENERAL_FLAG_IDS, GOALS, WOMEN_FLAG_IDS } from "@/lib/rehabverse/women-assessment";
import { T, useRvLang } from "./useLang";

type Ovaries = "kept" | "removed" | "unsure";
const STEPS = ["about", "conditions", "feel", "life", "safety"] as const;
const STAGE_ORDER = ["after_hysterectomy", "after_delivery", "pregnant_1", "pregnant_2", "pregnant_3", "planning", "later", "none"];

function Pill({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={"rv-pill " + (on ? "rv-pill-on" : "")}>{children}</button>;
}
function Card({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} onClick={onClick} className={"rv-card flex w-full items-center gap-3 text-left " + (on ? "rv-card-on" : "")}>
      <span className={"grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 " + (on ? "border-teal-500 bg-teal-500 text-white" : "border-slate-300")}>{on ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : null}</span>
      <span className="text-[14.5px] font-semibold leading-5 text-navy-800">{children}</span>
    </button>
  );
}

/** The women's assessment: stage and surgery, what troubles her, daily life and goals, then safety. It saves into the same clinic assessment record. */
export default function WomenAssessment({ ageYears: _age }: { ageYears?: number }) {
  const [lang] = useRvLang();
  const [i, setI] = useState(0);
  const [w, setW] = useState<WomenState>({ signs: [] });
  const [ovaries, setOvaries] = useState<Ovaries | null>(null);
  const [concerns, setConcerns] = useState<string[]>([]);
  const [conds, setConds] = useState<string[]>([]);
  const [pain, setPain] = useState<number | null>(null);
  const [duration, setDuration] = useState("");
  const [onset, setOnset] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [words, setWords] = useState("");
  const [meds, setMeds] = useState("");
  const [flags, setFlags] = useState<string[]>([]);
  const [none, setNone] = useState(false);
  const [result, setResult] = useState<IntakeResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const token = useRef(typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : "");
  const top = useRef<HTMLDivElement>(null);
  const step = STEPS[i];
  const toggle = (list: string[], set: (v: string[]) => void, id: string) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  const hyst = w.stage === "after_hysterectomy";
  const canNext = step === "about" ? !!w.stage : step === "feel" ? pain !== null : step === "safety" ? none || flags.length > 0 : true;
  const flagOption = (id: string) => INTAKE_RED_FLAGS.find((f) => f.id === id);

  const submit = () => {
    setError(null);
    start(async () => {
      const picked = CONCERNS.filter((c) => concerns.includes(c.id));
      const regions = [...new Set(picked.map((c) => c.region))];
      const symptoms = [...new Set(picked.map((c) => c.symptom))];
      const line = womenLine({ ...w, signs: [] });
      const condText = CONDITIONS.filter((c) => conds.includes(c.id)).map((c) => c.en).join("; ");
      const ov = ovaries ? `ovaries ${ovaries === "kept" ? "kept" : ovaries === "removed" ? "removed" : "unsure"}` : "";
      const goalText = GOALS.filter((g) => goals.includes(g.id)).map((g) => g.label.en).join("; ");
      const r = await submitAssessmentAction({
        client_token: token.current || undefined as unknown as string,
        regions: regions.length ? regions : ["lumbar", "hip"], symptoms, pain_now: pain ?? 0,
        duration: duration || undefined, onset: onset || (hyst ? "after_surgery" : undefined),
        functional_limitations: goalText ? `Goals: ${goalText}` : undefined,
        medical_conditions: [line, ov, condText ? `Known conditions: ${condText}.` : ""].filter(Boolean).join(" ").slice(0, 900) || undefined,
        medications: meds || undefined,
        other_symptoms: picked.map((c) => c.label.en).join("; ").slice(0, 900) || undefined,
        own_words: words || undefined,
        red_flags: flags,
      });
      if (!r.ok) return setError(r.code === "open_assessment_exists" ? "open" : r.code === "too many submissions" ? "rate" : "failed");
      setResult(r.result);
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  if (result) {
    const flagged = result.red_flag_level !== "none";
    return (
      <div ref={top} className="mx-auto max-w-2xl rv-glass space-y-4 p-5 sm:p-7 rv-fade-up">
        {flagged ? (
          <>
            <span className="rv-chip rv-chip-rose inline-flex items-center gap-1.5 text-xs"><AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> <T en="Please see a clinician first" ru="Pehle clinician se milein" /></span>
            <h1 className="font-heading text-2xl font-bold text-navy-800"><T en="Your answers need a clinician before any exercise." ru="Aap ke jawabat ke mutabiq exercise se pehle clinician ka check zaroori hai." /></h1>
            <p className="text-[15px] leading-7 text-slate-700"><T en="No exercise programme has been started. Your physiotherapist has been alerted. Please see your doctor or surgeon, and if the bleeding is heavy, you have a high fever, chest pain or trouble breathing, get emergency help today." ru="Koi exercise programme shuru nahi hua. Aap ke physiotherapist ko alert chala gaya. Apne doctor ya surgeon se milein, aur agar bleeding zyada ho, tez bukhar ho, seene mein dard ya saans mein mushkil ho to aaj hi emergency madad lein." /></p>
          </>
        ) : (
          <>
            <span className="rv-chip rv-chip-teal inline-flex items-center gap-1.5 text-xs"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> <T en="Assessment received" ru="Assessment mil gaya" /></span>
            <h1 className="font-heading text-2xl font-bold text-navy-800"><T en="Thank you. Your physiotherapist will read it." ru="Shukriya. Aap ke physiotherapist isay parhenge." /></h1>
            <p className="text-[15px] leading-7 text-slate-700"><T en="Your programme will appear on your page once it is ready and approved. Please do not start exercises on your own until then." ru="Programme tayyar aur approve hone par aap ke page par nazar aayega. Tab tak apne tor par exercise shuru na karein." /></p>
            {result.reference_code ? <p className="text-sm text-slate-600"><T en="Your reference:" ru="Aap ka reference:" /> <b>{result.reference_code}</b></p> : null}
          </>
        )}
        <Link href="/rehabverse/me" className="rv-btn rv-btn-primary"><T en="Go to my page" ru="Mere page par jayein" /> <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
    );
  }

  return (
    <div ref={top} className="mx-auto max-w-2xl rv-glass space-y-5 p-5 sm:p-7 rv-fade-up">
      <p className="rv-h"><T en={`Step ${i + 1} of ${STEPS.length}`} ru={`Qadam ${i + 1} / ${STEPS.length}`} /></p>
      <p className="flex items-start gap-2 text-[13.5px] leading-6 text-slate-600"><ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" /><span><T en="Only you and your physiotherapist see this. Tap what is true for you; skip what you prefer not to say." ru="Ye sirf aap aur aap ke physiotherapist dekhte hain. Jo theek ho us par tap karein; jo na batana chahein chhor dein." /></span></p>

      {step === "about" ? (
        <div className="space-y-4">
          <h1 className="font-heading text-2xl font-bold text-navy-800"><T en="About you" ru="Aap ke baare mein" /></h1>
          <div><p className="rv-label"><T en="Which is true for you?" ru="Aap ke liye kaun si baat theek hai?" /></p>
            <div className="flex flex-wrap gap-2">{STAGE_ORDER.map((id) => WOMEN_STAGES.find((s) => s.id === id)!).map((o) => <Pill key={o.id} on={w.stage === o.id} onClick={() => setW({ ...w, stage: o.id })}>{o.label[lang]}</Pill>)}</div></div>
          {w.stage === "after_delivery" ? <div><p className="rv-label"><T en="Type of delivery" ru="Delivery ki qisam" /></p><div className="flex gap-2"><Pill on={w.delivery === "normal"} onClick={() => setW({ ...w, delivery: "normal" })}>Normal</Pill><Pill on={w.delivery === "caesarean"} onClick={() => setW({ ...w, delivery: "caesarean" })}>Caesarean</Pill></div></div> : null}
          {hyst ? (
            <>
              <div><p className="rv-label"><T en="Type of operation" ru="Operation ki qisam" /></p><div className="flex flex-wrap gap-2">{SURGERY_TYPES.map((o) => <Pill key={o.id} on={w.surgery === o.id} onClick={() => setW({ ...w, surgery: o.id })}>{o.label[lang]}</Pill>)}</div></div>
              <div><p className="rv-label"><T en="When was the operation?" ru="Operation kab hua?" /></p><div className="flex flex-wrap gap-2">{SURGERY_SINCE.map((o) => <Pill key={o.id} on={w.since === o.id} onClick={() => setW({ ...w, since: o.id })}>{o.label[lang]}</Pill>)}</div></div>
              <div><p className="rv-label"><T en="Were your ovaries kept?" ru="Kya ovaries rakhi gayin?" /></p><div className="flex flex-wrap gap-2">
                {([["kept", "Kept", "Rakhi gayin"], ["removed", "Removed", "Nikaali gayin"], ["unsure", "Not sure", "Pata nahi"]] as const).map(([id, en, ru]) => <Pill key={id} on={ovaries === id} onClick={() => setOvaries(id)}>{lang === "ru" ? ru : en}</Pill>)}</div></div>
              <p className="text-[13.5px] leading-6 text-slate-600"><T en="After this operation your surgeon decides when exercise, lifting and anything pelvic may start. Your physiotherapist will plan around that." ru="Is operation ke baad exercise, wazan uthana aur pelvic kaam kab shuru ho, ye aap ka surgeon tay karta hai. Aap ke physiotherapist usi ke mutabiq plan banayenge." /></p>
            </>
          ) : null}
          {w.stage && w.stage !== "none" ? <div><p className="rv-label"><T en="Has your doctor or surgeon said exercise is fine?" ru="Kya doctor ya surgeon ne kaha hai ke exercise theek hai?" /></p><div className="flex flex-wrap gap-2">
            {([["yes", "Yes", "Haan"], ["no", "Not yet", "Abhi nahi"], ["unsure", "Not sure", "Pata nahi"]] as const).map(([id, en, ru]) => <Pill key={id} on={w.doctor === id} onClick={() => setW({ ...w, doctor: id })}>{lang === "ru" ? ru : en}</Pill>)}</div></div> : null}
        </div>
      ) : null}

      {step === "conditions" ? (
        <div className="space-y-4">
          <h1 className="font-heading text-2xl font-bold text-navy-800"><T en="Conditions you already know about" ru="Woh conditions jo aap pehle se jaanti hain" /></h1>
          <p className="text-[14px] text-slate-600"><T en="Tick any that apply, or none. This only helps your physiotherapist choose safely." ru="Jo theek ho tick karein, ya koi nahi. Is se physiotherapist ko mehfooz intekhab mein madad milti hai." /></p>
          <div className="grid gap-2 sm:grid-cols-2">{CONDITIONS.map((c) => <Card key={c.id} on={conds.includes(c.id)} onClick={() => toggle(conds, setConds, c.id)}>{c.label[lang]}</Card>)}</div>
          {conds.some((c) => ["pelvic_pain", "intimacy_pain"].includes(c)) ? <p className="rounded-xl bg-amber-50 p-3 text-[13.5px] leading-6 text-amber-950"><T en="With pelvic pain or pain with intercourse your physiotherapist will check you before any squeezing exercises. Relaxation exercises often suit better." ru="Pelvic dard ya ta'alluq mein dard ho to squeeze exercises se pehle physiotherapist aap ko check karenge. Aksar relaxation exercises behtar hoti hain." /></p> : null}
          {conds.includes("spine_fracture") || conds.includes("osteoporosis") ? <p className="rounded-xl bg-amber-50 p-3 text-[13.5px] leading-6 text-amber-950"><T en="Your physiotherapist will avoid bending forward under load and high-impact moves unless your clinician clears them." ru="Aap ke physiotherapist bojh ke saath aage jhukne aur zor wali harkaton se parhez karenge jab tak clinician ijazat na de." /></p> : null}
        </div>
      ) : null}

      {step === "feel" ? (
        <div className="space-y-4">
          <h1 className="font-heading text-2xl font-bold text-navy-800"><T en="What troubles you?" ru="Aap ko kya pareshan karta hai?" /></h1>
          <p className="text-[14px] text-slate-600"><T en="Tap all that apply." ru="Jo bhi theek ho sab par tap karein." /></p>
          <div className="grid gap-2 sm:grid-cols-2">{CONCERNS.map((c) => <Card key={c.id} on={concerns.includes(c.id)} onClick={() => toggle(concerns, setConcerns, c.id)}>{c.label[lang]}</Card>)}</div>
          <fieldset><legend className="rv-label"><T en="Discomfort or pain right now (0 = none, 10 = worst)" ru="Abhi takleef ya dard (0 = nahi, 10 = sab se zyada)" /> *</legend>
            <div className="rv-nprs">{Array.from({ length: 11 }, (_, n) => <button key={n} type="button" aria-pressed={pain === n} aria-label={`${n} — ${PAIN_WORDS[n][lang]}`} onClick={() => setPain(n)}>{n}</button>)}</div></fieldset>
          <div><p className="rv-label"><T en="For how long?" ru="Kitne arse se?" /></p><div className="flex flex-wrap gap-2">{INTAKE_DURATION.map((o) => <Pill key={o.id} on={duration === o.id} onClick={() => setDuration(o.id)}>{o.label[lang]}</Pill>)}</div></div>
          <div><p className="rv-label"><T en="How did it start?" ru="Ye kaise shuru hua?" /></p><div className="flex flex-wrap gap-2">{INTAKE_ONSET.map((o) => <Pill key={o.id} on={onset === o.id} onClick={() => setOnset(o.id)}>{o.label[lang]}</Pill>)}</div></div>
        </div>
      ) : null}

      {step === "life" ? (
        <div className="space-y-4">
          <h1 className="font-heading text-2xl font-bold text-navy-800"><T en="Your daily life and goals" ru="Aap ki rozana zindagi aur maqsad" /></h1>
          <div><p className="rv-label"><T en="What would you like to be able to do?" ru="Aap kya kar sakna chahti hain?" /></p><div className="grid gap-2 sm:grid-cols-2">{GOALS.map((g) => <Card key={g.id} on={goals.includes(g.id)} onClick={() => toggle(goals, setGoals, g.id)}>{g.label[lang]}</Card>)}</div></div>
          <div><label className="rv-label" htmlFor="wa-meds"><T en="Medicines you take (optional)" ru="Jo dawaiyan aap leti hain (optional)" /></label><input id="wa-meds" className="rv-input" maxLength={300} value={meds} onChange={(e) => setMeds(e.target.value)} /></div>
          <div><label className="rv-label" htmlFor="wa-words"><T en="Anything else you want your physiotherapist to know (optional)" ru="Aur kuch jo aap physiotherapist ko batana chahein (optional)" /></label><textarea id="wa-words" className="rv-input min-h-[96px]" maxLength={1500} value={words} onChange={(e) => setWords(e.target.value)} /></div>
        </div>
      ) : null}

      {step === "safety" ? (
        <div className="space-y-4">
          <h1 className="font-heading text-2xl font-bold text-navy-800"><T en="Last step: safety" ru="Aakhri qadam: safety" /></h1>
          <p className="text-[14px] text-slate-600"><T en="Do you have any of these right now? A “yes” is not a diagnosis. It is a safety step, so a clinician sees you before any exercise." ru="Kya abhi inmein se koi hai? “Haan” diagnosis nahi, safety ka qadam hai, taake exercise se pehle clinician aap ko dekhe." /></p>
          <div className="grid gap-2">
            {[...WOMEN_FLAG_IDS, ...GENERAL_FLAG_IDS].map((id) => flagOption(id)).filter(Boolean).map((f) => (
              <Card key={f!.id} on={flags.includes(f!.id)} onClick={() => { setNone(false); toggle(flags, setFlags, f!.id); }}>{f!.label[lang]}</Card>
            ))}
            <Card on={none} onClick={() => { setNone(!none); setFlags([]); }}><T en="None of these" ru="Inmein se koi nahi" /></Card>
          </div>
        </div>
      ) : null}

      {error ? <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-800">{error === "open" ? <T en="You already have an assessment open." ru="Aap ka assessment pehle se khula hai." /> : error === "rate" ? <T en="Too many tries. Please wait and try later." ru="Bohat koshishein. Baad mein try karein." /> : <T en="We could not send it. Please check your internet and try again." ru="Bhej nahi sake. Internet check karke dobara koshish karein." />}</p> : null}

      <div className="flex items-center justify-between gap-3">
        <button type="button" className="rv-btn rv-btn-ghost" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}><ArrowLeft className="h-4 w-4" aria-hidden="true" /> <T en="Back" ru="Wapas" /></button>
        {i < STEPS.length - 1 ? (
          <button type="button" className="rv-btn rv-btn-primary" onClick={() => { setI(i + 1); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }} disabled={!canNext}><T en="Next" ru="Aage" /> <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
        ) : (
          <button type="button" className="rv-btn rv-btn-primary" onClick={submit} disabled={pending || !canNext}><Send className="h-4 w-4" aria-hidden="true" /> <T en="Send to my physiotherapist" ru="Physiotherapist ko bhejein" /></button>
        )}
      </div>
    </div>
  );
}
