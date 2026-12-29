import PageLayout from "@/components/PageLayout/PageLayout";
import { RecipeGrid } from "@/components/RecipeCard/RecipeCard";
import styles from "./loading.module.css";

export default function Loading() {
	return (
		<PageLayout title="Coffee recipes">
			<RecipeGrid>
				{Array.from({ length: 6 }, (_, index) => (
					<li key={index} className={styles.card}>
						<div className={styles.photo} />
						<div className={styles.lines}>
							<div className={styles.title} />
							<div className={styles.text} />
						</div>
					</li>
				))}
			</RecipeGrid>
		</PageLayout>
	);
}
