import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AdminRecipesList from "@/components/AdminRecipesList/AdminRecipesList";
import PageLayout from "@/components/PageLayout/PageLayout";
import { getSession } from "@/lib/services/authService";
import { getRecipes } from "@/lib/services/recipesService.server";

// The page depends on who is logged in, so it cannot be built in advance
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Manage recipes | Coffee Recipes",
	robots: { index: false },
};

export default async function AdminRecipesPage() {
	const session = await getSession();
	if (!session?.user?.isAdmin) {
		redirect("/");
	}

	const { recipes } = await getRecipes(1, 100);

	return (
		<PageLayout
			title="Manage recipes"
			action={
				<Link href="/add-recipe" className="btnPrimary">
					Add a recipe
				</Link>
			}
		>
			<AdminRecipesList initialRecipes={recipes} />
		</PageLayout>
	);
}
