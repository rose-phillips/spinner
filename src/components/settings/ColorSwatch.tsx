import {usePreferenceStore} from "../stores/PreferenceStore";

const ColorSwatch = ({colorCount, spinnerThemeOverride}:{colorCount: "1" | "multi" | undefined, spinnerThemeOverride?: { value: string; themeColors: string[] }}) => {

  const {spinnerTheme: globalSpinnerTheme} = usePreferenceStore(preferences => preferences);
  const spinnerTheme = spinnerThemeOverride || globalSpinnerTheme;

return (
  <div className="d-flex"> 
    {colorCount === "multi" ?
    spinnerTheme?.themeColors.map((color) => {
     return <div className='color-swatch' style={{backgroundColor: `${color}`}}></div>
    }) 
  : <div className='color-swatch'></div>
  } 
  </div>
)
}

export default ColorSwatch