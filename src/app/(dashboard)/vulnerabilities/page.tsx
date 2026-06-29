import * as React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vulnerabilities | CrucibleAI",
  description: "Review and remediate system vulnerabilities.",
};

export default function VulnerabilitiesPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Vulnerabilities</h1>
      <p className="text-muted-foreground">
        Analyze detected vulnerabilities and track remediation status.
      </p>
    </div>
  );
}
