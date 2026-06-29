import * as React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team | CrucibleAI",
  description: "Manage team members and role-based access control.",
};

export default function TeamPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Team Management</h1>
      <p className="text-muted-foreground">
        Invite team members and configure access permissions.
      </p>
    </div>
  );
}
