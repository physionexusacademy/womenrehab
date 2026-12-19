import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Flower2, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import { HfhShell } from "@/components/hfh/Shell";
import { T } from "@/components/rehabverse/useLang";

export const metadata: Metadata = {
  title: "Health for Her — gentle, therapist-supervised care for women",
  description: "Health for Her: calm, step-by-step recovery and wellbeing programmes for women, supervised by a physiotherapist. Starting with Hystera Care, support after a hysterectomy.",
};

export default function Home() {
  return (
    <HfhShell>
      <section className="hfh-hero">
        <div>
          <p className="hfh-eyebrow"><T en="Health for Her" ru="Health for Her" /></p>
          <h1><T en="Gentle care for women, one calm step at a time." ru="Khawateen ke liye naram dekh-bhal, ek ek aasaan qadam." /></h1>
          <p className="hfh-lead"><T en="Recovery and wellbeing programmes made by a physiotherapist, followed at home at your own pace. We begin with Hystera Care, for life after a hysterectomy." ru="Physiotherapist ke banaye hue recovery aur wellbeing programmes, ghar par apni raftar se. Hum Hystera Care se shuru karte hain, hysterectomy ke baad ki zindagi ke liye." /></p>
          <div className="hfh-actions">
            <Link href="/hystera-care" className="hfh-btn"><T en="Explore Hystera Care" ru="Hystera Care dekhein" /> <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/rehabverse/register" className="hfh-btn soft"><T en="Create my account" ru="Account banayein" /></Link>
          </div>
        </div>
        <div className="hfh-art"><p><T en="You do not have to recover alone. A therapist walks with you." ru="Aap ko akele recover nahi karna. Therapist aap ke saath hain." /></p></div>
      </section>

      <section className="hfh-sec" aria-labelledby="progs">
        <h2 id="progs"><T en="Our programmes" ru="Hamare programmes" /></h2>
        <p><T en="Each programme is its own small space, with its own therapist-led plan." ru="Har programme apni alag chhoti jagah hai, apne therapist-led plan ke saath." /></p>
        <div className="hfh-grid">
          <Link href="/hystera-care" className="hfh-card s feat">
            <span className="hfh-tag"><T en="Available now" ru="Abhi maujood" /></span>
            <h3 style={{ fontSize: "1.3rem" }}>Hystera Care</h3>
            <p><T en="Life after a hysterectomy: monitor your recovery, understand common health issues and move safely with exercises that improve everyday quality of life." ru="Hysterectomy ke baad ki zindagi: apni recovery par nazar, aam sehat ke masail ki samajh, aur rozmarra zindagi behtar karne wali exercises." /></p>
            <span className="hfh-btn soft"><T en="Open" ru="Kholein" /> <ArrowRight size={16} aria-hidden="true" /></span>
          </Link>
          <div className="hfh-card b">
            <span className="hfh-tag"><T en="Coming soon" ru="Jald aa raha hai" /></span>
            <h3><T en="More programmes" ru="Mazeed programmes" /></h3>
            <p><T en="Pelvic floor, pregnancy and after delivery care will join, each with its own therapist-led plan." ru="Pelvic floor, hamal aur delivery ke baad ki dekh-bhal bhi shamil hogi, har ek ka apna plan." /></p>
          </div>
        </div>
      </section>

      <section className="hfh-sec" aria-labelledby="why">
        <h2 id="why"><T en="Why women choose Health for Her" ru="Khawateen Health for Her kyun chunti hain" /></h2>
        <div className="hfh-grid">
          {[
            [HeartHandshake, "l", ["Supervised by a therapist", "A physiotherapist reads your answers, writes your plan and opens each next day."], ["Therapist ki nigrani", "Physiotherapist aap ke jawab parhte, plan likhte aur har agla din kholte hain."]],
            [Leaf, "s", ["Gentle, at your pace", "Short daily steps, shown by a 3D guide, in English and Roman Urdu."], ["Naram, apni raftar se", "Chhote rozana qadam, 3D guide ke saath, English aur Roman Urdu mein."]],
            [Flower2, "b", ["Private", "Only you and your therapist see your records."], ["Private", "Sirf aap aur aap ke therapist aap ka record dekhte hain."]],
            [ShieldCheck, "l", ["Safety first", "Warning signs pause the programme and point you to your surgeon or doctor."], ["Pehle safety", "Khatre ki alamaat programme rok deti hain aur surgeon ya doctor ki taraf bhejti hain."]],
          ].map(([Icon, tone, en, ru], i) => {
            const I = Icon as typeof Leaf;
            const e = en as string[]; const r = ru as string[];
            return (
              <div key={i} className={`hfh-card ${tone as string}`}>
                <span className="hfh-ico"><I size={20} aria-hidden="true" /></span>
                <h3><T en={e[0]} ru={r[0]} /></h3>
                <p><T en={e[1]} ru={r[1]} /></p>
              </div>
            );
          })}
        </div>
      </section>
    </HfhShell>
  );
}
