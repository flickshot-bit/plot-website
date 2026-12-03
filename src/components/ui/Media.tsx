import type { ReactNode } from 'react'
import { media, type MediaSlot } from '../../data/media'

/** Renders real photography when a slot is filled, otherwise the illustrated scene. */
export function Media({ slot, alt, art, className = '', priority = false }: { slot: MediaSlot; alt: string; art: ReactNode; className?: string; priority?: boolean }) {
  const src = media[slot]
  if (src) return <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" className={`absolute inset-0 h-full w-full object-cover ${className}`} />
  return <div className={`absolute inset-0 ${className}`} role="img" aria-label={alt}>{art}</div>
}
