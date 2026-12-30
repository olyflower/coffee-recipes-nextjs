import Link from "next/link";
import Glass from "@/components/Glass/Glass";
import PageLayout from "@/components/PageLayout/PageLayout";
import styles from "./not-found.module.css";

export default function NotFound() {
	return (
		<PageLayout title="Page not found">
			<div className={styles.content}>
				<Glass layers={[]} />
				<div>
					<p>This cup is empty: there is no page at this address.</p>
					<Link href="/recipes" className="btnPrimary">
						See all recipes
					</Link>
				</div>
			</div>
		</PageLayout>
	);
}
