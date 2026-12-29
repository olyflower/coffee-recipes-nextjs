"use client";

import { useState } from "react";
import Link from "next/link";
import { CoffeeRecipe } from "@/lib/types";
import { deleteRecipe } from "@/lib/services/recipesService.client";
import toast from "react-hot-toast";
import styles from "./AdminRecipesList.module.css";

interface Props {
	initialRecipes: CoffeeRecipe[];
}

export default function AdminRecipesList({ initialRecipes }: Props) {
	const [recipes, setRecipes] = useState(initialRecipes);

	const handleDelete = async (id: number) => {
		const confirmed = window.confirm(
			"Are you sure you want to delete this recipe?",
		);
		if (!confirmed) return;
		try {
			await deleteRecipe(id);
			setRecipes((prev) => prev.filter((r) => r.id !== id));
			toast.success("Recipe deleted");
		} catch (err) {
			console.error(err);
			toast.error("Failed to delete recipe");
		}
	};

	return (
		<section className={styles.container}>
			<h1 className={styles.title}>Admin panel: recipes</h1>
			{recipes.length === 0 ? (
				<p>There are no recipes</p>
			) : (
				<ul className={styles.recipes}>
					{recipes.map((recipe) => (
						<li key={recipe.id} className={styles.recipe}>
							<span>{recipe.title}</span>

							<div className={styles.btns}>
								<Link
									href={`/admin/edit-recipe/${recipe.id}`}
									className={`${styles.btn} ${styles.btnEdit}`}
								>
									Edit
								</Link>

								<button
									className={`${styles.btn} ${styles.btnDelete}`}
									onClick={() => handleDelete(recipe.id)}
								>
									Delete
								</button>
							</div>
						</li>
					))}
				</ul>
			)}
		</section>
	);
}
