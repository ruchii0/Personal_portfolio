export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(pointer: fine) and (hover: hover)').matches
}

export const EASE_EXPO = 'expo.out'
export const EASE_SMOOTH = 'power3.out'
export const EASE_IN_OUT = 'power2.inOut'
