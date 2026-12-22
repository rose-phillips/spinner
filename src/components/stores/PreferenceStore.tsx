import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {PreferenceStore} from "../../utils/types";


export const usePreferenceStore = create<PreferenceStore>()(
  persist(
    (set) => ({
        spinnerSound: undefined,
        victorySound: undefined,
        spinnerAutoplay: false,
        victorySoundAutoplay: false,
        confettiCount: 1,
        primaryColor: undefined,
        spinnerTheme: undefined,
        lastWinner: undefined,
    setSpinnerSound: (spinnerSound) =>
        set({spinnerSound}),
    setVictorySound: (victorySound) =>
        set({victorySound}),
    setSpinnerAutoplay: (spinnerAutoplay) =>
        set({spinnerAutoplay}),
    setVictorySoundAutoplay: (victorySoundAutoplay) =>
        set({victorySoundAutoplay}),
      setConfettiCount: (confettiCount) =>
        set({confettiCount}),
      setPrimaryColor: (primaryColor) =>
        set({primaryColor}),
      setSpinnerTheme: (spinnerTheme) =>
        set({spinnerTheme}),
      setLastWinner: (lastWinner) =>
        set({lastWinner}),
    }),
    {
      name: "SpinnerApp.preferences",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
