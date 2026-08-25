import {useRef} from "react";

export const PreferencesButton = ({
	showText,
	onOpen,
}: {
	showText: boolean;
	onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) => {

	return (
		<>
			<button
				onClick={onOpen}
				className="preferences-button"
			>
				<i className="fa-solid fa-sliders"></i>
				{showText && <> Preferences</>}
			</button>
		</>
	);
};