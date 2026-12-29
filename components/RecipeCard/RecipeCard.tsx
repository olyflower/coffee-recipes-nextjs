import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CoffeeRecipe } from "@/lib/types";
import styles from "./RecipeCard.module.css";

// The list for the pages that show several cards
export function RecipeGrid({ children }: { children: ReactNode }) {
	return <ul className={styles.grid}>{children}</ul>;
}

type RecipeCardProps = {
	recipe: Pick<CoffeeRecipe, "title" | "slug" | "description" | "photoUrl">;
	// Depends on the page: h2 right under the h1, h3 inside a section
	heading?: "h2" | "h3";
};

export default function RecipeCard({
	recipe,
	heading: Heading = "h2",
}: RecipeCardProps) {
	return (
		<Link href={`/recipes/${recipe.slug}`} className={styles.card}>
			<div className={styles.photo}>
				<Image
					src={recipe.photoUrl || "/images/default.jpg"}
					alt=""
					fill
					sizes="(max-width: 860px) 112px, 360px"
				/>
			</div>
			<div>
				<Heading className={styles.title}>{recipe.title}</Heading>
				<p className={styles.description}>{recipe.description}</p>
			</div>
		</Link>
	);
}
