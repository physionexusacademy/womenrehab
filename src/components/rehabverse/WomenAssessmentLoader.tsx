"use client";

import dynamic from "next/dynamic";

const WomenAssessment = dynamic(() => import("./WomenAssessment"), { ssr: false, loading: () => <div className="mx-auto h-64 max-w-2xl animate-pulse rounded-3xl bg-slate-100" aria-hidden="true" /> });

export function WomenAssessmentLoader({ ageYears }: { ageYears?: number }) {
  return <WomenAssessment ageYears={ageYears} />;
}
