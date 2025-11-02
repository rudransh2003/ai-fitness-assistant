import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import GlassCard from '../components/GlassCard'
import { Button } from '../components/Button'
import { useNavigate } from 'react-router-dom'
import { usePlanStore } from '../store/planStore'
import { generatePlan, getQuote } from '../utils/api'

const Schema = z.object({
  name: z.string().min(2),
  age: z.coerce.number().int().min(10).max(90),
  gender: z.enum(['Male','Female','Other']),
  heightCm: z.coerce.number().min(100).max(230),
  weightKg: z.coerce.number().min(35).max(250),
  goal: z.enum(['Weight Loss','Muscle Gain','Endurance','General Fitness']),
  level: z.enum(['Beginner','Intermediate','Advanced']),
  location: z.enum(['Home','Gym','Outdoor']),
  diet: z.enum(['Veg','Non-Veg','Vegan','Keto']),
  medicalHistory: z.string().optional(),
  stressLevel: z.enum(['Low','Moderate','High']).optional(),
});

type FormValues = z.infer<typeof Schema>;

export default function Home() {
  const nav = useNavigate();
  const setProfile = usePlanStore(s => s.setProfile);
  const setPlan = usePlanStore(s => s.setPlan);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(Schema) });

  const onSubmit = async (values: FormValues) => {
    setProfile(values as any);
    const { plan } = await generatePlan(values);
    setPlan(plan);
    try { const q = await getQuote(); localStorage.setItem('daily-quote', JSON.stringify({ d: new Date().toDateString(), q: q.quote })); } catch {}
    nav('/plan');
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <GlassCard>
        <h1 className="text-2xl font-bold mb-2">Your Fitness Profile</h1>
        <p className="opacity-75 mb-6">Fill this quick form to generate a personalized plan.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-4">
          <input {...register('name')} placeholder="Name" className="glass px-4 py-3 col-span-2" />
          <input {...register('age')} placeholder="Age" className="glass px-4 py-3" />
          <select {...register('gender')} className="glass px-4 py-3">
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
          <input {...register('heightCm')} placeholder="Height (cm)" className="glass px-4 py-3" />
          <input {...register('weightKg')} placeholder="Weight (kg)" className="glass px-4 py-3" />
          <select {...register('goal')} className="glass px-4 py-3 col-span-2">
            <option>Weight Loss</option><option>Muscle Gain</option><option>Endurance</option><option>General Fitness</option>
          </select>
          <select {...register('level')} className="glass px-4 py-3">
            <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
          </select>
          <select {...register('location')} className="glass px-4 py-3">
            <option>Home</option><option>Gym</option><option>Outdoor</option>
          </select>
          <select {...register('diet')} className="glass px-4 py-3 col-span-2">
            <option>Veg</option><option>Non-Veg</option><option>Vegan</option><option>Keto</option>
          </select>
          <textarea {...register('medicalHistory')} placeholder="Medical history (optional)" className="glass px-4 py-3 col-span-2" />
          <select {...register('stressLevel')} className="glass px-4 py-3 col-span-2">
            <option value="">Stress level (optional)</option>
            <option>Low</option><option>Moderate</option><option>High</option>
          </select>

          {Object.entries(errors).length > 0 && (
            <div className="col-span-2 text-red-300 text-sm">Please fix the highlighted fields.</div>
          )}

          <div className="col-span-2 flex gap-3">
            <Button disabled={isSubmitting}>{isSubmitting ? 'Generating…' : 'Generate Plan'}</Button>
            <a className="px-4 py-2 rounded-xl border border-white/20" href="https://elevenlabs.io" target="_blank">TTS Setup</a>
          </div>
        </form>
      </GlassCard>

      <GlassCard>
        <h2 className="text-xl font-bold mb-3">What you get</h2>
        <ul className="space-y-2 opacity-90">
          <li>• Daily workout plan with sets/reps & rests</li>
          <li>• Diet plan by meals (breakfast → dinner + snacks)</li>
          <li>• Tips & motivation, dark mode, PDF export</li>
          <li>• "Read My Plan" (TTS) + AI images per item</li>
        </ul>
        <div className="mt-6 text-sm opacity-70">All content is generated live from AI — nothing hardcoded.</div>
      </GlassCard>
    </div>
  )
}
