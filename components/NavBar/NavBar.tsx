import { Suspense } from "react";
import Link from "next/link";
import MobMenu from "@/components/MobMenu/MobMenu";
import SearchBar from "@/components/SearchBar/SearchBar";
import GoogleAuthButton from "@/components/GoogleAuthButton/GoogleAuthButton";
import FavoriteNavButton from "@/components/FavoriteNavButton/FavoriteNavButton";
import ThemeSwitch from "@/components/ThemeSwitch/ThemeSwitch";
import AdminLink from "./AdminLink";
import styles from "./NavBar.module.css";

const navLinks = [
	{ href: "/recipes", label: "Recipes" },
	{ href: "/about", label: "About" },
];

export default function Navbar() {
	return (
		<header className={styles.header}>
			<Link href="/" className={styles.logo}>
				Coffee recipes
			</Link>

			<nav className={styles.desktopNav} aria-label="Main">
				{navLinks.map((link) => (
					<Link key={link.href} href={link.href}>
						{link.label}
					</Link>
				))}
				<FavoriteNavButton />
				<AdminLink />
			</nav>

			<div className={styles.search}>
				<Suspense
					fallback={<div className={styles.searchPlaceholder} />}
				>
					<SearchBar />
				</Suspense>
			</div>

			<ThemeSwitch />

			<div className={styles.desktopAuth}>
				<GoogleAuthButton />
			</div>

			<div className={styles.mobileMenu}>
				<MobMenu navLinks={navLinks} />
			</div>
		</header>
	);
}
