// src/pages/Saved.tsx
import React from "react";
import PlanView from "../utils/Planview"

export default function Saved() {
  const raw = typeof window !== "undefined" ? localStorage.getItem("saved-plan") : null;
  if (!raw) return <div className="glass p-5">No saved plan yet.</div>;

  const parsed = JSON.parse(raw);
  const plan = parsed?.plan ?? parsed?.planData ?? parsed?.data ?? parsed; // be tolerant
  const profile = parsed?.profile ?? parsed?.meta ?? { name: "You", goal: "", level: "", diet: "", location: "" };

  if (!plan?.workout || !plan?.diet) {
    return <div className="glass p-5">Saved data is not a valid plan. Please generate and save again.</div>;
  }

  return (
    <PlanView
      plan={plan}
      profile={profile}
      showHeaderActions={false}   // hide Export/Regenerate/Save here (optional)
      // you can still pass onExportPdf if you want Export on Saved page:
      // onExportPdf={() => exportElementToPDF('plan-print')}
    />
  );
}