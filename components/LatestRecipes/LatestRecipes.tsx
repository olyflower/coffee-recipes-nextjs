import Image from "next/image";
import Link from "next/link";
import { getLatestRecipes } from "@/lib/services/recipesService.server";
import styles from "./LatestRecipes.module.css";

export default async function LatestRecipes() {
	const recipes = await getLatestRecipes();

	if (recipes.length === 0) return null;

	return (
		<section className={styles.section}>
			<div className={styles.container}>
				<h2>Latest recipes</h2>
				<div className={styles.cards}>
					{recipes.map((recipe) => (
						<Link
							key={recipe.id}
							href={`/recipes/${recipe.slug}`}
							className={styles.card}
						>
							<div className={styles.photo}>
								<Image
									src={
										recipe.photoUrl || "/images/default.jpg"
									}
									alt=""
									fill
									sizes="(max-width: 860px) 112px, 360px"
								/>
							</div>
							<div>
								<h3>{recipe.title}</h3>
								<p>{recipe.description}</p>
							</div>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
