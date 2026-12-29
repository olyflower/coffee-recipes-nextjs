import type { ReactNode } from "react";
import styles from "./PageLayout.module.css";

type PageLayoutProps = {
	title: string;
	// A button or a link next to the title
	action?: ReactNode;
	children: ReactNode;
};

export default function PageLayout({
	title,
	action,
	children,
}: PageLayoutProps) {
	return (
		<>
			<div className={styles.top}>
				<h1>{title}</h1>
				{action}
			</div>
			<div className={styles.content}>
				<div className={styles.container}>{children}</div>
			</div>
		</>
	);
}
