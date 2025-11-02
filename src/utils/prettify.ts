import type { Plan, DayPlan, DietPlan } from '../types/plan'

export function planSectionText(plan: Plan, section: 'workout' | 'diet'): string {
  if (section === 'workout') {
    return plan.workout
      .map((d: DayPlan) => `# ${d.day}\n` + d.exercises.map((e) => `• ${e.name} — ${e.sets} sets x ${e.reps} | Rest ${e.rest}`).join('\n'))
      .join('\n\n')
  }
  const d: DietPlan = plan.diet
  const lines: string[] = []
  const push = (title: string, meals: any[]) => {
    if (!meals?.length) return;
    lines.push(`## ${title}`);
    meals.forEach((m) => {
      const cal = m.calories ? ` • ${m.calories} kcal` : '';
      lines.push(`• ${m.name}${cal}`);
    });
  };
  push('Breakfast', (d as any).breakfast)
  push('Lunch', (d as any).lunch)
  push('Dinner', (d as any).dinner)
  push('Snacks', (d as any).snacks)
  return lines.join('\n')
}
