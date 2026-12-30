"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { LeadRequestChrome } from "@/components/forms/lead-request-chrome";
import { LeadBriefForm } from "@/components/forms/lead-brief-form";

function BriefFormWithSource() {
  const searchParams = useSearchParams();
  const sourceHint = useMemo(() => searchParams.get("source")?.trim() || null, [searchParams]);

  return <LeadBriefForm variant="page" sourceHint={sourceHint} />;
}

function FormFallback() {
  return (
    <div
      className="h-32 animate-pulse rounded border border-[var(--border)] bg-[color-mix(in_srgb,var(--text)_4%,transparent)]"
      aria-hidden
    />
  );
}

export function BriefRequestSection() {
  return (
    <LeadRequestChrome mode="page">
      <Suspense fallback={<FormFallback />}>
        <BriefFormWithSource />
      </Suspense>
    </LeadRequestChrome>
  );
}
