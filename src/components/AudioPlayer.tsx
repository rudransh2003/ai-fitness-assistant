import { useEffect, useRef } from 'react'

export default function AudioPlayer({ src, onEnd }: { src?: string; onEnd?: () => void }) {
  const ref = useRef<HTMLAudioElement>(null)
  useEffect(() => { if (src && ref.current) { ref.current.play().catch(() => {}) } }, [src])
  return <audio ref={ref} src={src} onEnded={onEnd} controls className="w-full" />
}
