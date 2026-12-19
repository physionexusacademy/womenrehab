import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Medical Disclaimer: Health for Her",
  description: "Medical disclaimer for Health for Her exercise support after surgery, delivery and for pelvic health.",
  alternates: {
    canonical: "https://womenrehab.womenrehab-pk.workers.dev/legal/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <LegalPage title="Medical Disclaimer">
      <p>{siteConfig.medicalDisclaimer}</p>
      <h2>Surgery and recovery</h2>
      <p>
        After an operation such as a hysterectomy, your surgeon decides when exercise, lifting and any pelvic activity may start. Stop and contact your
        surgeon or doctor the same day for fever, a wound that is red, leaking or opening, heavy bleeding, foul-smelling discharge, a hot swollen calf,
        chest pain or trouble breathing. In an emergency call your local emergency number (1122 in much of Pakistan).
      </p>
      <h2>Camera and AI</h2>
      <p>
        The camera form check estimates movement angles; it cannot see inside the body. The AI assistant explains and organises, and never diagnoses or
        prescribes.
      </p>
    </LegalPage>
  );
}
