import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getUserFavorites } from "@/lib/services/favoritesService.server";
import FavoriteCard from "@/components/FavoriteCard/FavoriteCard";
import LoginButton from "@/components/LoginButton/LoginButton";
import PageLayout from "@/components/PageLayout/PageLayout";
import { RecipeGrid } from "@/components/RecipeCard/RecipeCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
	title: "Favorites | Coffee Recipes",
	// Everyone sees their own list, so search engines do not need it
	robots: { index: false },
};

export default async function FavoritesPage() {
	const session = await getServerSession(authOptions);

	if (!session?.user?.id) {
		return (
			<PageLayout title="Favorites">
				<p className={styles.message}>
					Log in to save recipes and find them here.
				</p>
				<LoginButton callbackUrl="/favorites">Log in</LoginButton>
			</PageLayout>
		);
	}

	const favorites = await getUserFavorites(Number(session.user.id));

	return (
		<PageLayout title="Favorites">
			{favorites.length === 0 ? (
				<>
					<p className={styles.message}>
						Nothing here yet. Open a recipe and press “Add to
						favorites”.
					</p>
					<Link href="/recipes" className="btnPrimary">
						See all recipes
					</Link>
				</>
			) : (
				<RecipeGrid>
					{favorites.map((favorite) => (
						<FavoriteCard
							key={favorite.id}
							recipe={favorite.recipe}
						/>
					))}
				</RecipeGrid>
			)}
		</PageLayout>
	);
}
