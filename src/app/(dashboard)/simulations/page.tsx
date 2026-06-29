import * as React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Simulations | CrucibleAI",
  description: "Manage and run strategic simulations.",
};

export default function SimulationsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Simulations</h1>
      <p className="text-muted-foreground">
        Configure and execute automated strategic simulations.
      </p>
    </div>
  );
}
