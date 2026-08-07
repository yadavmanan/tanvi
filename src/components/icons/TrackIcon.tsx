import {
  Smile,
  Sparkles,
  Zap,
  Wind,
  type LucideIcon,
} from 'lucide-react'
import type { Track } from '../../data/services'

const ICONS: Record<Track, LucideIcon> = {
  dental: Smile,
  skin: Sparkles,
  laser: Zap,
  hair: Wind,
}

export function TrackIcon({ track, size = 24, className }: { track: Track; size?: number; className?: string }) {
  const Icon = ICONS[track]
  return <Icon size={size} className={className} strokeWidth={1.75} aria-hidden="true" />
}
