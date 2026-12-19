import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use: Health for Her",
  description: "Terms for using Health for Her: therapist-supervised exercise support for women.",
  alternates: { canonical: "https://womenrehab.womenrehab-pk.workers.dev/legal/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <h2>What this service is</h2>
      <p>
        Health for Her gives exercise and recovery support for women, planned and supervised by a physiotherapist. It supports your care. It does not
        replace an in-person assessment, your surgeon or your doctor, and it is not for emergencies.
      </p>
      <h2>Your programme</h2>
      <p>
        A physiotherapist reviews your answers and chooses, approves and can change or pause your programme. Please follow it only after it has been
        approved for you, and stop and contact your surgeon, doctor or clinic if you feel worse or notice any warning sign.
      </p>
      <h2>Accounts</h2>
      <p>
        New accounts are checked by the clinic before use. Please give true information and keep your password private. The clinic may pause an account
        for safety reasons.
      </p>
      <h2>No guaranteed results</h2>
      <p>Recovery differs for every woman. Health for Her does not promise any particular outcome.</p>
      <h2>Content</h2>
      <p>
        The exercise guides, videos and texts on this site belong to Health for Her and may not be copied or redistributed without permission.
      </p>
    </LegalPage>
  );
}
