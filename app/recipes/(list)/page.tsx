import type { Metadata } from "next";
import Link from "next/link";
import AddRecipeCheck from "@/components/AddRecipeCheck/AddRecipeCheck";
import PageLayout from "@/components/PageLayout/PageLayout";
import RecipeCard, { RecipeGrid } from "@/components/RecipeCard/RecipeCard";
import { getRecipes } from "@/lib/services/recipesService.server";
import styles from "./page.module.css";

export const metadata: Metadata = {
	title: "Coffee Recipes – Brewing Guides & Step-by-Step Methods",
	description: "Discover classic and unique coffee recipes.",
	alternates: {
		canonical: "/recipes",
	},
};

const RECIPES_PER_PAGE = 6;

type PageProps = {
	searchParams: Promise<{ page?: string; search?: string }>;
};

export default async function RecipesPage({ searchParams }: PageProps) {
	const { page, search = "" } = await searchParams;

	// "abc", "-1" and "1.5" become a normal page number
	const currentPage = Math.max(1, Math.floor(Number(page)) || 1);

	const { recipes, total } = await getRecipes(
		currentPage,
		RECIPES_PER_PAGE,
		search,
	);
	const totalPages = Math.ceil(total / RECIPES_PER_PAGE);

	// Every page link keeps the search
	const getPageUrl = (pageNumber: number) => {
		const params = new URLSearchParams();
		if (search) params.set("search", search);
		params.set("page", String(pageNumber));
		return `/recipes?${params}`;
	};

	return (
		<PageLayout
			title={search ? `Results for “${search}”` : "Coffee recipes"}
			action={<AddRecipeCheck />}
		>
			{recipes.length === 0 ? (
				<div className={styles.empty}>
					<p>
						{search && total === 0
							? "Nothing found. Try another name, for example latte or mocha."
							: "There are no recipes on this page."}
					</p>
					<Link href="/recipes" className="btnPrimary">
						See all recipes
					</Link>
				</div>
			) : (
				<RecipeGrid>
					{recipes.map((recipe) => (
						<li key={recipe.id}>
							<RecipeCard recipe={recipe} />
						</li>
					))}
				</RecipeGrid>
			)}

			{recipes.length > 0 && totalPages > 1 && (
				<nav className={styles.pagination} aria-label="Pages">
					{currentPage > 1 && (
						<Link
							href={getPageUrl(currentPage - 1)}
							className={`btnPrimary ${styles.previous}`}
						>
							Previous
						</Link>
					)}
					<span className={styles.pageInfo}>
						Page {currentPage} of {totalPages}
					</span>
					{currentPage < totalPages && (
						<Link
							href={getPageUrl(currentPage + 1)}
							className={`btnPrimary ${styles.next}`}
						>
							Next
						</Link>
					)}
				</nav>
			)}
		</PageLayout>
	);
}
