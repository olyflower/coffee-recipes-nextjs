import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<Link href="/" className={styles.logo}>
					Coffee recipes
				</Link>
				<nav className={styles.links} aria-label="Footer">
					<Link href="/recipes">Recipes</Link>
					<Link href="/about">About</Link>
				</nav>
				<span>© {new Date().getFullYear()}</span>
			</div>
		</footer>
	);
}
