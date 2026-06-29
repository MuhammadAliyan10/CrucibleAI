import * as React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documents | CrucibleAI",
  description: "Access and manage platform documents and audit reports.",
};

export default function DocumentsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Documents</h1>
      <p className="text-muted-foreground">
        View generated reports, audit logs, and strategic documents.
      </p>
    </div>
  );
}
