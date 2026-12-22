
export interface SoundsInfo {
  value: string;
  soundName: string;
  sound: string;
}

export interface Scores {
  [year: number]: number[],
}

export interface Item {
  id: string;
  option: string;
  include: boolean;
  allScores: Scores;
  score: number;
  active: boolean;
  preferences?: UserPreferences;
}

export interface SpinnerSoundChoice {
  value: string;
  timeout?: number;
  duration?: number;
}

export interface SpinnerThemeChoice {
  value: string;
  themeColors: string[];
}

export interface PreferenceStore {
  spinnerSound: SpinnerSoundChoice | undefined;
  victorySound: string | undefined;
  spinnerAutoplay: boolean;
  victorySoundAutoplay: boolean;
  confettiCount: number;
  primaryColor: string | undefined;
  spinnerTheme: SpinnerThemeChoice | undefined;
  lastWinner: string | undefined;
  setSpinnerSound: (newSound: SpinnerSoundChoice) => void;
  setVictorySound: (newSound: string) => void;
  setSpinnerAutoplay: (newSound: boolean) => void;
  setVictorySoundAutoplay: (newSound: boolean) => void;
  setConfettiCount: (newSound: number) => void;
  setPrimaryColor: (newPrimaryTextColor: string) => void;
  setSpinnerTheme: (newSpinnerTheme: SpinnerThemeChoice) => void;
  setLastWinner: (newWinner: string) => void;
}

export interface UserPreferences {
  spinnerSound: SpinnerSoundChoice | undefined;
  victorySound: string | undefined;
  spinnerAutoplay: boolean;
  victorySoundAutoplay: boolean;
  confettiCount: number;
  primaryColor: string | undefined;
  spinnerTheme: SpinnerThemeChoice | undefined;
}