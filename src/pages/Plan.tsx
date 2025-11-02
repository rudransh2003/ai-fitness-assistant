// src/pages/Plan.tsx
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { usePlanStore } from "../store/planStore";
import { exportElementToPDF } from "../utils/exportPdf";
import PlanView from "../utils/Planview"

export default function Plan() {
  const nav = useNavigate();
  const plan = usePlanStore(s => s.plan);
  const profile = usePlanStore(s => s.profile);

  useEffect(() => { if (!plan) nav('/'); }, [plan]);

  const dailyQuote = useMemo(() => {
    const raw = localStorage.getItem('daily-quote');
    if (!raw) return '';
    try { const { d, q } = JSON.parse(raw); if (d === new Date().toDateString()) return q; } catch {}
    return '';
  }, []);

  if (!plan || !profile) return null;

  return (
    <PlanView
      plan={plan}
      profile={profile}
      quote={dailyQuote}
      showHeaderActions
      onExportPdf={() => exportElementToPDF('plan-print')}
      onRegenerate={() => nav('/')}
      onSave={() => { localStorage.setItem('saved-plan', JSON.stringify({ profile, plan })); alert('Saved locally ✅'); }}
    />
  );
}
