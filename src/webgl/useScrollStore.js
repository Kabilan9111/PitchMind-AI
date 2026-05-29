import { create } from 'zustand'

export const useScrollStore = create((set) => ({
  progress: 0,       // 0 → 1 over 400vh
  mouseX: 0,         // -1 → 1 normalized
  mouseY: 0,         // -1 → 1 normalized
  impactFired: false,
  setProgress: (p) => set({ progress: p }),
  setMouse: (x, y) => set({ mouseX: x, mouseY: y }),
  fireImpact: () => set({ impactFired: true }),
  resetImpact: () => set({ impactFired: false }),
}))
