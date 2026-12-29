import type { Metadata } from "next";
import { redirect } from "next/navigation";
import PageLayout from "@/components/PageLayout/PageLayout";
import RecipeForm from "@/components/RecipeForm/RecipeForm";
import { getSession } from "@/lib/services/authService";

// The page depends on who is logged in, so it cannot be built in advance
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Add a recipe | Coffee Recipes",
	robots: { index: false },
};

export default async function AddRecipePage() {
	const session = await getSession();

	if (!session?.user) {
		redirect("/recipes");
	}

	return (
		<PageLayout title="Add a recipe">
			<RecipeForm />
		</PageLayout>
	);
}
