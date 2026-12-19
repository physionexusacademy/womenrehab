import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, Bot, Camera, ClipboardList, Dumbbell, HeartPulse, UserCheck } from "lucide-react";
import { HfhShell } from "@/components/hfh/Shell";
import { T } from "@/components/rehabverse/useLang";

export const metadata: Metadata = {
  title: "Hystera Care — recovery after a hysterectomy | Health for Her",
  description: "Hystera Care: understand life after a hysterectomy, monitor your recovery, know common health issues and follow gentle exercises supervised by a physiotherapist.",
};

type L = [string, string];
const li = (items: [string, string][]) => (
  <ul className="hfh-list">{items.map(([en, ru], i) => <li key={i}><T en={en} ru={ru} /></li>)}</ul>
);

export default function HysteraCare() {
  return (
    <HfhShell>
      <section className="hfh-hero">
        <div>
          <p className="hfh-eyebrow">Health for Her</p>
          <h1>Hystera Care</h1>
          <p className="hfh-lead"><T en="Support for life after a hysterectomy: watch your recovery, understand what is common, and move with confidence, with a physiotherapist guiding every step." ru="Hysterectomy ke baad ki zindagi mein madad: recovery par nazar, kya aam hai uski samajh, aur itminan se harkat, har qadam par physiotherapist ki rehnumai ke saath." /></p>
          <div className="hfh-actions">
            <Link href="/rehabverse/register" className="hfh-btn"><T en="Start Hystera Care" ru="Hystera Care shuru karein" /> <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/rehabverse/library" className="hfh-btn soft"><T en="See the exercises in 3D" ru="Exercises 3D mein dekhein" /></Link>
          </div>
        </div>
        <div className="hfh-art"><p><T en="Healing is not a race. Small, safe steps count." ru="Recovery daud nahi. Chhote, mehfooz qadam bhi ginte hain." /></p></div>
      </section>

      <section className="hfh-sec" aria-labelledby="life">
        <div className="hfh-card s feat">
          <span className="hfh-ico"><HeartPulse size={20} aria-hidden="true" /></span>
          <h2 id="life"><T en="Life after a hysterectomy" ru="Hysterectomy ke baad ki zindagi" /></h2>
          <p><T en="Every woman heals at her own pace, and your surgeon decides when each activity may start. In general, expect:" ru="Har khatoon apni raftar se theek hoti hai, aur har activity kab shuru ho, ye aap ka surgeon tay karta hai. Aam tor par:" /></p>
          {li([
            ["Tiredness and a need for more rest than usual in the first weeks.", "Pehle hafton mein thakan aur aam se zyada aaram ki zaroorat."],
            ["Gentle walking and light daily tasks, building up slowly.", "Naram chalna aur halke rozmarra kaam, aahista barhate hue."],
            ["No heavy lifting, straining or pushing down until your surgeon clears you.", "Surgeon ki ijazat tak bhari wazan uthana, zor lagana ya neeche dabao nahi."],
            ["Mixed feelings are normal. Talk about them with someone you trust.", "Mili-juli kaifiyat aam hai. Kisi bharosemand se baat karein."],
          ])}
        </div>
      </section>

      <section className="hfh-sec" aria-labelledby="monitor">
        <h2 id="monitor"><T en="How to monitor your recovery" ru="Apni recovery par nazar kaise rakhein" /></h2>
        <p><T en="A short daily check-in, a minute or two, so you and your therapist can see the trend." ru="Rozana ek chhota check-in, ek do minute ka, taake aap aur therapist rujhan dekh sakein." /></p>
        <div className="hfh-grid">
          <div className="hfh-card l"><span className="hfh-ico"><ClipboardList size={20} aria-hidden="true" /></span><h3><T en="You note" ru="Aap likhti hain" /></h3>{li([["Pain before, during and after exercise", "Exercise se pehle, dauran aur baad dard"], ["Energy and sleep", "Taqat aur neend"], ["Wound, bleeding, bowel and bladder", "Zakham, bleeding, pait aur peshab"], ["Mood", "Mizaaj"]])}</div>
          <div className="hfh-card b"><span className="hfh-ico"><Activity size={20} aria-hidden="true" /></span><h3><T en="Your therapist sees" ru="Therapist dekhte hain" /></h3>{li([["A simple green, amber or red for each day", "Har din ka sada green, amber ya red"], ["Your progress over time", "Waqt ke saath aap ki progress"], ["Any concern, right away", "Koi bhi fikr, foran"]])}</div>
        </div>
      </section>

      <section className="hfh-sec" aria-labelledby="issues">
        <h2 id="issues"><T en="Health issues to know about" ru="Sehat ke masail jinhein jaanna zaroori hai" /></h2>
        <div className="hfh-grid">
          <div className="hfh-card"><h3><T en="Common, and usually manageable" ru="Aam, aur aksar qabil-e-intizam" /></h3>{li([["Tiredness and low energy", "Thakan aur kam taqat"], ["Constipation or straining", "Qabz ya zor lagana"], ["Back or lower tummy aches", "Kamar ya nichle pait mein dard"], ["Bladder changes and pelvic floor weakness", "Peshab mein tabdeeli aur pelvic floor ki kamzori"], ["Scar tightness or sensitivity", "Nishan mein khichao ya hassasiyat"], ["Low mood, sleep problems, or menopause-type symptoms", "Udaasi, neend ke masail, ya menopause jaisi alamaat"]])}</div>
          <div className="hfh-warn"><h3><T en="Contact your surgeon or doctor today if you have" ru="Aaj hi surgeon ya doctor se rabta karein agar" /></h3>{li([["Fever or chills", "Bukhar ya kapkapi"], ["A wound that is red, leaking or opening", "Zakham laal ho, ristay ya khul jaye"], ["Foul-smelling discharge or heavy bleeding", "Badbudaar discharge ya zyada bleeding"], ["A hot, swollen, painful calf", "Garam, soojhi, dardnaak pindli"], ["Chest pain or trouble breathing (get emergency help)", "Seene mein dard ya saans mein mushkil (emergency madad lein)"]])}</div>
        </div>
      </section>

      <section className="hfh-sec" aria-labelledby="ex">
        <div className="hfh-card b feat">
          <span className="hfh-ico"><Dumbbell size={20} aria-hidden="true" /></span>
          <h2 id="ex"><T en="Exercises to improve your quality of life" ru="Zindagi behtar karne wali exercises" /></h2>
          <p><T en="Gentle movements that rebuild strength and ease for everyday life, started only when your surgeon allows:" ru="Naram harkatein jo rozmarra zindagi ke liye taqat aur aasani wapas laati hain, sirf surgeon ki ijazat par shuru hon:" /></p>
          {li([["Breathing and ankle pumps for circulation", "Circulation ke liye saans aur ankle pumps"], ["Heel slides and seated marching for gentle leg movement", "Naram tangon ki harkat ke liye heel slides aur seated marching"], ["Pelvic tilts for the lower back", "Kamar ke liye pelvic tilts"], ["Later, core and pelvic floor work when cleared", "Baad mein, ijazat milne par core aur pelvic floor ka kaam"]])}
          <div className="hfh-actions"><Link href="/rehabverse/library" className="hfh-btn soft"><T en="Watch them with the 3D guide" ru="3D guide ke saath dekhein" /></Link></div>
        </div>
      </section>

      <section className="hfh-sec" aria-labelledby="smart">
        <h2 id="smart"><T en="Camera check and AI helper" ru="Camera check aur AI madadgar" /></h2>
        <p><T en="Two optional helpers sit beside your therapist. They never replace her or him." ru="Do optional madadgar aap ke therapist ke saath hain. Ye un ki jagah nahi lete." /></p>
        <div className="hfh-grid">
          <div className="hfh-card l"><span className="hfh-ico"><Camera size={20} aria-hidden="true" /></span><h3><T en="Camera form check" ru="Camera form check" /></h3><p><T en="On supported exercises such as the bridge and supine marching, your phone camera tracks your movement on your own device and gives gentle cues: slow down, keep your hips level, hold a little longer. It estimates angles; it cannot see inside the body." ru="Bridge aur supine marching jaisi exercises par aap ka phone camera aap ki harkat apne hi device par dekhta hai aur naram hidayat deta hai: aahista, kulhe barabar, thora zyada rukein. Ye andaza lagata hai; jism ke andar nahi dekh sakta." /></p></div>
          <div className="hfh-card s"><span className="hfh-ico"><Bot size={20} aria-hidden="true" /></span><h3><T en="AI helper" ru="AI madadgar" /></h3><p><T en="It explains an exercise in simple words, helps with your daily check-in and flags worries to your therapist. It never diagnoses or prescribes, and a warning sign stops the programme." ru="Ye exercise saada alfaaz mein samjhata hai, rozana check-in mein madad karta hai aur fikr therapist tak pohanchata hai. Ye diagnosis ya prescription nahi karta, aur khatre ki alamat programme rok deti hai." /></p></div>
        </div>
        <p><T en="Both are switched on for you by your clinic after you register." ru="Dono register karne ke baad aap ke liye clinic on karti hai." /></p>
      </section>

      <section className="hfh-sec" aria-labelledby="sup">
        <h2 id="sup"><T en="Supervised by a therapist, every step" ru="Har qadam par therapist ki nigrani" /></h2>
        <ol className="hfh-steps">
          <li><h3><T en="Create your account" ru="Account banayein" /></h3><p><T en="A few private questions, including your surgery and your surgeon's clearance." ru="Kuch private sawal, jin mein aap ki surgery aur surgeon ki ijazat shamil hai." /></p></li>
          <li><h3><T en="Therapist builds your plan" ru="Therapist plan banate hain" /></h3><p><T en="A real physiotherapist reviews your answers. Nothing is automatic." ru="Ek real physiotherapist aap ke jawab dekhte hain. Kuch bhi automatic nahi." /></p></li>
          <li><h3><T en="Follow each day" ru="Har din follow karein" /></h3><p><T en="A 3D guide shows each exercise. You give feedback afterwards." ru="3D guide har exercise dikhata hai. Baad mein aap feedback dete hain." /></p></li>
          <li><h3><T en="The next day opens safely" ru="Agla din mehfooz tareeqe se khulta hai" /></h3><p><T en="Only after your feedback and your therapist's approval." ru="Sirf aap ke feedback aur therapist ki approval ke baad." /></p></li>
        </ol>
        <div className="hfh-actions">
          <Link href="/rehabverse/register" className="hfh-btn"><UserCheck size={16} aria-hidden="true" /> <T en="Begin with a therapist" ru="Therapist ke saath shuru karein" /></Link>
        </div>
      </section>
    </HfhShell>
  );
}
