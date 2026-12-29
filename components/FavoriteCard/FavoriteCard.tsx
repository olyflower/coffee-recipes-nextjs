"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import RecipeCard from "@/components/RecipeCard/RecipeCard";
import { CoffeeRecipe } from "@/lib/types";
import styles from "./FavoriteCard.module.css";

type FavoriteCardProps = {
	recipe: Pick<
		CoffeeRecipe,
		"id" | "title" | "slug" | "description" | "photoUrl"
	>;
};

export default function FavoriteCard({ recipe }: FavoriteCardProps) {
	const [isRemoving, setIsRemoving] = useState(false);
	const router = useRouter();

	async function handleRemove() {
		try {
			setIsRemoving(true);

			const response = await fetch("/api/favorites", {
				method: "DELETE",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ recipeId: recipe.id }),
			});

			if (!response.ok) {
				throw new Error("Failed to remove favorite");
			}

			router.refresh();
			toast.success("Removed from favorites");
		} catch (error) {
			console.error(error);
			toast.error("Something went wrong");
		} finally {
			setIsRemoving(false);
		}
	}

	return (
		<li>
			<RecipeCard recipe={recipe} />
			<button
				type="button"
				onClick={handleRemove}
				disabled={isRemoving}
				className={styles.remove}
				aria-label={`Remove ${recipe.title} from favorites`}
			>
				{isRemoving ? "Removing..." : "Remove"}
			</button>
		</li>
	);
}
