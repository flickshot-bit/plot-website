/**
 * Photography slots. Every slot currently falls back to the illustrated scene.
 * Drop licensed photographs into /public/images and set the path here
 * (e.g. hero: '/images/hero.jpg') — no component changes needed.
 */
export type MediaSlot =
  | 'hero'
  | 'philosophy'
  | 'philosophyLotus'
  | 'banyan'
  | 'lotus'
  | 'heritage'
  | 'garden'
  | 'belong'
  | 'rung-1'
  | 'rung-2'
  | 'rung-3'
  | 'rung-4'
  | 'rung-5'

export const media: Record<MediaSlot, string> = {
  hero: '/images/hero.jpg', // "A German Fable" (Wikimedia Commons, CC0) — no attribution required
  philosophy: '',
  philosophyLotus: '',
  banyan: '',
  lotus: '',
  heritage: '',
  garden: '',
  belong: '',
  'rung-1': '/images/rung-1.jpg',
  'rung-2': '/images/rung-2.jpg',
  'rung-3': '/images/rung-3.jpg',
  'rung-4': '/images/rung-4.jpg',
  'rung-5': '/images/rung-5.jpg',
}
