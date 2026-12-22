import SelectComponent from "./SelectComponent";
import ToggleComponent from "./ToggleComponent";

import soundList from "../SoundFiles.json";
import colors from "../Colors.json"

import { usePreferenceStore } from "../stores/PreferenceStore";
import RangeComponent from "./RangeComponent";

import {forwardRef} from "react";
import {Item, UserPreferences} from "../../utils/types";


interface PreferencesPaneProps {
  item?: Item;
  onItemPreferenceChange?: (itemId: string, preferences: UserPreferences) => void;
  showOnlyVictorySound?: boolean;
}

export const PreferencesPane = forwardRef<HTMLDialogElement, PreferencesPaneProps>(({ item, onItemPreferenceChange, showOnlyVictorySound }, ref) => {

  const globalPrefs = usePreferenceStore((preferences) => preferences);

  const {
    setVictorySound,
    setSpinnerSound,
    setSpinnerAutoplay,
    setVictorySoundAutoplay,
    setConfettiCount,
    setPrimaryColor,
    setSpinnerTheme,
    victorySound,
    spinnerSound,
    spinnerAutoplay,
    victorySoundAutoplay,
    confettiCount,
    primaryColor,
    spinnerTheme
  } = globalPrefs;

  const currentPrefs: UserPreferences = item?.preferences || {
    victorySound,
    spinnerSound,
    spinnerAutoplay,
    victorySoundAutoplay,
    confettiCount,
    primaryColor,
    spinnerTheme
  };

  const updatePreference = (key: keyof UserPreferences, value: any) => {
    if (item && onItemPreferenceChange) {
      const newPrefs = { ...currentPrefs, [key]: value };
      onItemPreferenceChange(item.id, newPrefs);
    } else {
      // Fallback to global setters if no item is provided
      switch (key) {
        case 'victorySound': setVictorySound(value); break;
        case 'spinnerSound': setSpinnerSound(value); break;
        case 'spinnerAutoplay': setSpinnerAutoplay(value); break;
        case 'victorySoundAutoplay': setVictorySoundAutoplay(value); break;
        case 'confettiCount': setConfettiCount(value); break;
        case 'primaryColor': setPrimaryColor(value); break;
        case 'spinnerTheme': setSpinnerTheme(value); break;
      }
    }
  };

  // default the sound prefs to the first sound in the list if none are set

  const handleVictorySoundChange = (option: any) => {
    updatePreference('victorySound', option.value);
  };

  const handleSpinnerSoundChange = (option: any) => {
    updatePreference('spinnerSound', {
      value: option.value,
      timeout: option.timeout,
      duration: option.duration,
    });
  };

  const handleSpinnerAutoplayChange = (e: any) => {
    e.preventDefault();
    // grab the value of the select
    const preference = e.target.checked;
    updatePreference('spinnerAutoplay', preference);
  };
  const handleVictorySoundAutoplayChange = (e: any) => {
    e.preventDefault();
    // grab the value of the select
    const preference = e.target.checked;
    updatePreference('victorySoundAutoplay', preference);
  };
  const handleConfettiCountChange = (e: any) => {
    e.preventDefault();
    // grab the value of the select
    const preference = Number(e.target.value);
    updatePreference('confettiCount', preference);
  };

  const handleTextColorChange = (option: any) => {
    updatePreference('primaryColor', option.value);
  };

  const handleSpinnerThemeChange = (option: any) => {
    updatePreference('spinnerTheme', {
      value: option.value,
      themeColors: option.themeColors
    });
  };

  const closePreferencesModal = (e: any) => {
    if (e.target === (ref as React.MutableRefObject<HTMLDialogElement>).current) {
      (ref as React.MutableRefObject<HTMLDialogElement>).current?.close();
    }
  };

  return (
    <>
      <dialog onClick={closePreferencesModal} ref={ref}>
        <div className="preferences-popup">
          <div className="sounds-container">
            {!showOnlyVictorySound && (
              <div className="sounds-inner-container">
                <SelectComponent
                  inputName="Spinner Sound"
                  defaultValue="Please Select"
                  options={soundList.spinnerSounds}
                  handleSelectChange={handleSpinnerSoundChange}
                  preferenceChoice={
                    currentPrefs.spinnerSound?.value ?? soundList.spinnerSounds[0].value
                  }
                  preferenceType="sound"
                />
                <ToggleComponent
                  label="Auto play"
                  name="spinnerSoundToggle"
                  handleChange={handleSpinnerAutoplayChange}
                  preferenceChoice={currentPrefs.spinnerAutoplay ?? false}
                />
              </div>
            )}
            <div className="sounds-inner-container">
              <SelectComponent
                inputName="Victory Sound"
                defaultValue="Please Select"
                options={soundList.victorySounds}
                handleSelectChange={handleVictorySoundChange}
                preferenceChoice={
                  currentPrefs.victorySound ?? soundList.victorySounds[0].value
                }
                preferenceType="sound"
              />

              <ToggleComponent
                label="Auto play"
                name="victorySoundToggle"
                handleChange={handleVictorySoundAutoplayChange}
                preferenceChoice={currentPrefs.victorySoundAutoplay ?? false}
              />
            </div>
          </div>
          {!showOnlyVictorySound && (
            <>
              <div>
                <RangeComponent
                  label="Confetti Colours"
                  name="confettiCounter"
                  handleChange={handleConfettiCountChange}
                  preferenceChoice={currentPrefs.confettiCount ?? 1}
                />
              </div>
              <SelectComponent
                inputName="Primary Colour"
                defaultValue="green"
                options={colors.primaryColors}
                handleSelectChange={handleTextColorChange}
                preferenceChoice={
                  currentPrefs.primaryColor ?? ""
                }
                preferenceType="color"
                colorCount="1"
              />
              <SelectComponent
                inputName="Spinner Theme"
                defaultValue="mono"
                options={colors.spinnerThemes}
                handleSelectChange={handleSpinnerThemeChange}
                preferenceChoice={
                  currentPrefs.spinnerTheme?.value ?? colors.spinnerThemes[0].value
                }
                preferenceType="color"
                colorCount="multi"
                spinnerThemeOverride={currentPrefs.spinnerTheme}
              />
            </>
          )}
        </div>
      </dialog>
    </>
  );
});
