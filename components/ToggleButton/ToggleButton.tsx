import { Menu, X } from "lucide-react";
import styles from "./ToggleButton.module.css";

type ToggleButtonProps = {
	isOpen: boolean;
	toggleMenu: () => void;
};

export default function ToggleButton({
	isOpen,
	toggleMenu,
}: ToggleButtonProps) {
	return (
		<button
			className={styles.toggle}
			onClick={toggleMenu}
			aria-expanded={isOpen}
			aria-label={isOpen ? "Close menu" : "Open menu"}
		>
			{isOpen ? <X size={24} /> : <Menu size={24} />}
		</button>
	);
}
