import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import PageLayout from "@/components/PageLayout/PageLayout";
import RecipeForm from "@/components/RecipeForm/RecipeForm";
import { getSession } from "@/lib/services/authService";
import { getRecipeById } from "@/lib/services/recipesService.server";

export const metadata: Metadata = {
	title: "Edit recipe | Coffee Recipes",
	robots: { index: false },
};

type PageProps = {
	params: Promise<{ id: string }>;
};

export default async function EditRecipePage({ params }: PageProps) {
	// Check the rights first, and only then read the database
	const session = await getSession();
	if (!session?.user?.isAdmin) {
		redirect("/");
	}

	const { id } = await params;
	const recipe = await getRecipeById(Number(id));
	if (!recipe) {
		notFound();
	}

	return (
		<PageLayout title="Edit recipe">
			<RecipeForm recipe={recipe} />
		</PageLayout>
	);
}
