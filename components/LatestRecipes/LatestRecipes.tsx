import { getLatestRecipes } from "@/lib/services/recipesService.server";
import RecipeCard, { RecipeGrid } from "@/components/RecipeCard/RecipeCard";
import styles from "./LatestRecipes.module.css";

export default async function LatestRecipes() {
	const recipes = await getLatestRecipes();

	if (recipes.length === 0) return null;

	return (
		<section className={styles.section}>
			<div className={styles.container}>
				<h2>Latest recipes</h2>
				<RecipeGrid>
					{recipes.map((recipe) => (
						<li key={recipe.id}>
							<RecipeCard recipe={recipe} heading="h3" />
						</li>
					))}
				</RecipeGrid>
			</div>
		</section>
	);
}
