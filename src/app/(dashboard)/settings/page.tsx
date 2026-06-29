import * as React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings | CrucibleAI",
  description: "Configure workspace and user settings.",
};

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      <p className="text-muted-foreground">
        Manage your personal preferences and workspace configuration.
      </p>
    </div>
  );
}
