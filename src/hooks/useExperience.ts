import { useEffect, useReducer, useState } from 'react'
export type Scene = 1|2|3|4|5|6|7|8|9
export type State = { scene: Scene; accepted: boolean; revealed: boolean; opening: boolean }
export type Event = { type: 'NEXT'|'BACK'|'SKIP'|'OPEN_SEAL'|'REVEAL_ALL'|'ACCEPT'|'REPLAY'|'CONTINUE_LETTER' }
export const initial: State = { scene: 1, accepted: false, revealed: false, opening: false }
export function reducer(s: State, e: Event): State {
  switch (e.type) {
    case 'REPLAY': return initial
    case 'OPEN_SEAL': return s.scene === 3 && !s.opening ? {...s, opening:true} : s
    case 'ACCEPT': return s.scene === 9 && !s.accepted ? {...s, accepted:true} : s
    case 'CONTINUE_LETTER': return s.scene === 5 ? {...s, scene:6, revealed:true} : s
    case 'REVEAL_ALL': return s.scene === 5 ? {...s, revealed:true} : s
    case 'BACK': return s.scene === 1 ? s : {...s, scene:(s.scene-1) as Scene, accepted:false, opening:false}
    case 'SKIP':
    case 'NEXT': {
      if (s.scene === 9 || (s.scene === 3 && !s.opening && e.type !== 'SKIP')) return s
      return {...s, scene:(s.scene+1) as Scene, opening:false, revealed:s.revealed || s.scene === 5}
    }
  }
}
export function useExperience() { return useReducer(reducer, initial) }
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => { const q = window.matchMedia('(prefers-reduced-motion: reduce)'); const change = () => setReduced(q.matches); q.addEventListener('change',change); return () => q.removeEventListener('change',change) }, [])
  return reduced
}
export function useAdvance(callback: () => void, ms: number | null) {
  useEffect(() => { if (ms === null) return; const id = window.setTimeout(callback,ms); return () => window.clearTimeout(id) }, [callback,ms])
}
