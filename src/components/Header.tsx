import { Link } from "react-router-dom";
import {PreferencesPane} from "./settings/PreferencesPane";
import {usePreferenceStore} from "./stores/PreferenceStore"
import {bootstrapLocalStorage} from "../common/helpers/general";
import {PreferencesButton} from "./settings/PreferencesButton";
import {useRef} from "react";

const Header = () => {
  	// check to see if there are any sounds set in the preferences
	// if not, set some defaults
	bootstrapLocalStorage(usePreferenceStore());
    const dialogRef = useRef<HTMLDialogElement>(null);

    const openModal = (e: React.MouseEvent) => {
        e.preventDefault();
        dialogRef.current?.showModal();
    };
  return (
    <div>
      <header className="header">
        <Link to="/" className="link">
          <h1 className="mx-auto my-3">{"<StandUpSpinner/>"}</h1>
        </Link>

            <PreferencesPane />
          <PreferencesButton showText={true} onOpen={openModal} />
          <PreferencesPane ref={dialogRef} />
      </header>
    </div>
  );
};

export default Header;
