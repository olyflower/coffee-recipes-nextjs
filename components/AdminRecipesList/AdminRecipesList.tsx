"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { deleteRecipe } from "@/lib/services/recipesService.client";
import { CoffeeRecipe } from "@/lib/types";
import styles from "./AdminRecipesList.module.css";

type AdminRecipesListProps = {
	initialRecipes: CoffeeRecipe[];
};

export default function AdminRecipesList({
	initialRecipes,
}: AdminRecipesListProps) {
	const [recipes, setRecipes] = useState(initialRecipes);

	const handleDelete = async (recipe: CoffeeRecipe) => {
		const confirmed = window.confirm(
			`Delete "${recipe.title}"? You cannot undo this.`,
		);
		if (!confirmed) return;

		try {
			await deleteRecipe(recipe.id);
			setRecipes((prev) => prev.filter((r) => r.id !== recipe.id));
			toast.success("Recipe deleted");
		} catch (error) {
			console.error(error);
			toast.error("Failed to delete recipe");
		}
	};

	if (recipes.length === 0) {
		return <p>There are no recipes yet.</p>;
	}

	return (
		<ul className={styles.list}>
			{recipes.map((recipe) => (
				<li key={recipe.id} className={styles.item}>
					<Link
						href={`/recipes/${recipe.slug}`}
						className={styles.title}
					>
						{recipe.title}
					</Link>
					<Link
						href={`/admin/edit-recipe/${recipe.id}`}
						className={styles.action}
						aria-label={`Edit ${recipe.title}`}
					>
						Edit
					</Link>
					<button
						type="button"
						className={`${styles.action} ${styles.delete}`}
						onClick={() => handleDelete(recipe)}
						aria-label={`Delete ${recipe.title}`}
					>
						Delete
					</button>
				</li>
			))}
		</ul>
	);
}
