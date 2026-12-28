"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import styles from "./ThemeSwitch.module.css";

const subscribe = () => () => {};

const ThemeSwitch = () => {
	// False on the server and during hydration, true in the browser
	const mounted = useSyncExternalStore(
		subscribe,
		() => true,
		() => false,
	);
	const { theme, setTheme } = useTheme();

	if (!mounted) {
		return <div className={styles.placeholder} />;
	}

	const toggleTheme = () => {
		setTheme(theme === "dark" ? "light" : "dark");
	};

	return (
		<button
			className={styles.toggleBtn}
			onClick={toggleTheme}
			aria-label="Toggle Theme"
		>
			{theme === "dark" ? (
				<Sun size={20} className={styles.iconSun} />
			) : (
				<Moon size={20} className={styles.iconMoon} />
			)}
		</button>
	);
};

export default ThemeSwitch;
