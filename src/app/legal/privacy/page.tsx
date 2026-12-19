import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy: How Your Information Is Used",
  description: "How Health for Her handles your account, health answers, exercise records, camera and AI assistant.",
  alternates: { canonical: "https://womenrehab.womenrehab-pk.workers.dev/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <h2>What we collect</h2>
      <p>
        When you create an account we collect your name, age, phone number, city and, if you give one, your email address. When you complete the
        assessment we collect what you tell us about your health, for example your surgery or delivery, symptoms, pain scores, daily goals and any
        warning signs you tick. While you follow your programme we collect your daily feedback and exercise records.
      </p>
      <h2>Who can see it</h2>
      <p>
        Only you and the physiotherapists at Health for Her can see your records. We do not sell your information and we do not show it to advertisers.
        Alert emails never contain your health details; they only tell the clinic to open the dashboard.
      </p>
      <h2>Camera</h2>
      <p>
        The optional camera form check runs on your own phone or computer. The video is not recorded and not sent to us. Only the result, such as a
        count or a note about your form, may be saved with your exercise record.
      </p>
      <h2>AI assistant</h2>
      <p>
        If your physiotherapist switches the AI assistant on for you, the text you type to it is processed by an AI service (the free Cloudflare AI) so it
        can answer. The assistant only helps explain exercises and organise your answers. It never diagnoses or prescribes, and your physiotherapist
        makes every decision. You can ask for it to be switched off at any time.
      </p>
      <h2>Keeping it safe</h2>
      <p>
        Your records are stored in a protected database and are sent over an encrypted connection. Please use a password that only you know and do not
        share it.
      </p>
      <h2>Your choices</h2>
      <p>
        You may ask the clinic to correct or delete your account and records. Records that a clinic is required to keep may be kept for as long as the
        law requires. Contact the clinic using the details on this site.
      </p>
    </LegalPage>
  );
}
