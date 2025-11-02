// src/components/PlanView.tsx
import React, { useMemo, useState } from "react";
import GlassCard from "../components/GlassCard"
import ImageModal from "../components/ImageModal"
import AudioPlayer from "../components/AudioPlayer";
import StatChip from "../components/StatChip";
import { genImage, tts } from "./api";
import { planSectionText } from "./prettify";
import { speakInBrowser } from "./say";

type Exercise = { name: string; sets: number; reps: string; rest: string; tips?: string[] };
type DayPlan = { day: string; exercises: Exercise[] };
type Meal = { name: string; calories?: number };
type DietPlan = { breakfast?: Meal[]; lunch?: Meal[]; dinner?: Meal[]; snacks?: Meal[] };
type Plan = { workout?: DayPlan[]; diet?: DietPlan; tips?: string[]; motivation?: string };
type Profile = { name: string; goal: string; level: string; diet: string; location: string };

function asArray<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : [];
}
function normalizePlan(p: Plan) {
  return {
    workout: asArray<DayPlan>(p?.workout).map(d => ({
      day: d?.day ?? "Day",
      exercises: asArray<Exercise>(d?.exercises).map(e => ({
        name: e?.name ?? "Exercise",
        sets: Number.isFinite(e?.sets) ? e.sets : 3,
        reps: e?.reps ?? "8–12",
        rest: e?.rest ?? "60s",
        tips: asArray<string>(e?.tips),
      })),
    })),
    diet: {
      breakfast: asArray<Meal>(p?.diet?.breakfast),
      lunch: asArray<Meal>(p?.diet?.lunch),
      dinner: asArray<Meal>(p?.diet?.dinner),
      snacks: asArray<Meal>(p?.diet?.snacks),
    },
    tips: asArray<string>(p?.tips),
    motivation: p?.motivation ?? "",
  };
}

export default function PlanView({
  plan,
  profile,
  showHeaderActions = true,
  onExportPdf,
  onRegenerate,
  onSave,
  quote,
}: {
  plan: Plan;
  profile: Profile;
  showHeaderActions?: boolean;
  onExportPdf?: () => void;
  onRegenerate?: () => void;
  onSave?: () => void;
  quote?: string;
}) {
  const safe = normalizePlan(plan);
  const [audioSrc, setAudioSrc] = useState<string>();
  const [imgOpen, setImgOpen] = useState(false);
  const [imgUrl, setImgUrl] = useState<string>();

  const onListen = async (section: 'workout' | 'diet') => {
    const text = planSectionText(plan as any, section);
    try {
      const url = await tts(text);      // calls /.netlify/functions/tts
      setAudioSrc(url);                  // AudioPlayer plays it
    } catch (err: any) {
      // 400 with "TTS_DISABLED_NO_API_KEY" or any other failure → fallback
      try {
        await speakInBrowser(text);
        // optional: toast/alert to say it's using browser voice
        // alert("Using browser voice (no ElevenLabs key configured).");
      } catch {
        alert("TTS unavailable. Add ELEVENLABS_API_KEY or enable browser speech.");
      }
    }
  }

  const onImage = async (prompt: string) => {
    setImgOpen(true);
    setImgUrl(undefined);
    try {
      const { url } = await genImage(prompt);
      setImgUrl(url);
    } catch {
      setImgUrl(undefined);
    }
  };

  return (
    <div className="space-y-6">
      <GlassCard>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <h1 className="text-2xl font-bold">Hi {profile.name}, here’s your personalized plan ✨</h1>
          {showHeaderActions && (
            <div className="ml-auto flex gap-2">
              {onExportPdf && (
                <button onClick={onExportPdf} className="px-3 py-2 rounded-lg bg-white/10">Export PDF</button>
              )}
              {onRegenerate && (
                <button onClick={onRegenerate} className="px-3 py-2 rounded-lg bg-white/10">Regenerate</button>
              )}
              {onSave && (
                <button onClick={onSave} className="px-3 py-2 rounded-lg bg-white/10">Save</button>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <StatChip label="Goal" value={profile.goal} />
          <StatChip label="Level" value={profile.level} />
          <StatChip label="Diet" value={profile.diet} />
          <StatChip label="Location" value={profile.location} />
        </div>
        {quote && <div className="mt-4 text-brand-200">“{quote}”</div>}
      </GlassCard>

      <div id="plan-print" className="grid lg:grid-cols-2 gap-6">
        {/* Workout */}
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold">🏋️ Workout Plan</h2>
            <div className="flex gap-2">
              <button onClick={() => onListen("workout")} className="px-3 py-1 rounded-lg bg-white/10">Listen</button>
            </div>
          </div>
          <div className="space-y-5">
            {safe.workout.map((d, i) => (
              <div key={i} className="border-t border-white/10 pt-4">
                <div className="font-semibold mb-2">{d.day}</div>
                <ul className="space-y-2">
                  {d.exercises.map((e, j) => (
                    <li
                      key={j}
                      className="flex items-start justify-between gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition"
                    >
                      <div>
                        <div className="font-medium">{e.name}</div>
                        <div className="text-sm opacity-75">
                          {e.sets} sets × {e.reps} • Rest {e.rest}
                        </div>
                        {e.tips?.length ? (
                          <ul className="text-xs opacity-70 list-disc ml-5 mt-1">
                            {e.tips.map((t, k) => (
                              <li key={k}>{t}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                      <button
                        onClick={() => onImage(`${e.name}, fitness exercise, realistic, 4:3, high detail`)}
                        className="px-3 py-1 rounded-lg bg-brand-500/20 hover:bg-brand-500/30"
                      >
                        View
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {!safe.workout.length && (
              <div className="text-sm opacity-70">No workout items found in this plan.</div>
            )}
          </div>
        </GlassCard>

        {/* Diet */}
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold">🥗 Diet Plan</h2>
            <div className="flex gap-2">
              <button onClick={() => onListen("diet")} className="px-3 py-1 rounded-lg bg-white/10">Listen</button>
            </div>
          </div>

          {(["breakfast", "lunch", "dinner", "snacks"] as const).map((mealKey) => {
            const items = asArray<Meal>((safe.diet as any)[mealKey]);
            return (
              <div key={mealKey} className="border-t border-white/10 pt-4">
                <div className="font-semibold mb-2 capitalize">{mealKey}</div>
                {items.length ? (
                  <ul className="space-y-2">
                    {items.map((m, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10"
                      >
                        <div>
                          <div className="font-medium">{m.name}</div>
                          <div className="text-sm opacity-75">{m.calories ? `${m.calories} kcal` : ""}</div>
                        </div>
                        <button
                          onClick={() => onImage(`${m.name}, food photography, high detail, 4:3`)}
                          className="px-3 py-1 rounded-lg bg-brand-500/20 hover:bg-brand-500/30"
                        >
                          View
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-sm opacity-70">No items.</div>
                )}
              </div>
            );
          })}
        </GlassCard>
      </div>

      {/* Optional tips/motivation if present */}
      {(safe.tips?.length || safe.motivation) && (
        <div className="grid md:grid-cols-2 gap-6">
          {safe.tips?.length ? (
            <GlassCard>
              <h3 className="text-lg font-semibold mb-2">Tips</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm opacity-90">
                {safe.tips.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </GlassCard>
          ) : null}
          {safe.motivation ? (
            <GlassCard>
              <h3 className="text-lg font-semibold mb-2">Motivation</h3>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm opacity-90">
                {safe.motivation}
              </div>
            </GlassCard>
          ) : null}
        </div>
      )}

      <div className="glass p-4">
        <AudioPlayer src={audioSrc} onEnd={() => setAudioSrc(undefined)} />
      </div>

      <ImageModal open={imgOpen} url={imgUrl} onClose={() => setImgOpen(false)} />
    </div>
  );
}