export default function StatChip({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sm">
      <span className="opacity-70 mr-1">{label}:</span>
      <span className="font-semibold">{value}</span>
    </div>
  )
}
