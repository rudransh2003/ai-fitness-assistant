import { PropsWithChildren } from 'react'
export default function GlassCard({ children }: PropsWithChildren) {
  return (
    <div className="glass p-5 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-brand-400/10" />
      {children}
    </div>
  )
}
