export const dynamic = "force-dynamic";

import Image from "next/image";
import Link from "next/link";
import { getPopularRecipes } from "@/lib/services/recipesService.server";
import styles from "./PopularRecipes.module.css";

export default async function PopularRecipes() {
	const recipes = await getPopularRecipes();

	return (
		<section className={styles.container}>
			<h2 className={styles.title}>Popular recipes</h2>
			{!recipes || recipes.length === 0 ? (
				<p>There are currently no recipes available</p>
			) : (
				<div className={styles.cards}>
					{recipes.map((recipe) => (
						<Link
							key={recipe.id}
							href={`/recipes/${recipe.slug}`}
							className={styles.card}
						>
							<div className={styles.imageWrapper}>
								<Image
									src={
										recipe.photoUrl || "/images/default.jpg"
									}
									alt={recipe.title}
									fill
									sizes="(max-width: 727px) 100vw, (max-width: 1087px) 50vw, 360px"
									className={styles.image}
								/>
							</div>
							<h3>{recipe.title}</h3>
							<p>{recipe.description}</p>
						</Link>
					))}
				</div>
			)}
		</section>
	);
}
