import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/services/authService";
import { prisma } from "@/lib/prisma";
import { deleteS3Object, getS3KeyFromUrl } from "@/lib/services/fileService";

const bucketName = process.env.AWS_BUCKET_NAME!;

export async function DELETE(
	_req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const session = await getSession();

		if (!session?.user?.isAdmin) {
			return NextResponse.json(
				{ message: "Access denied" },
				{ status: 403 },
			);
		}

		const recipeId = Number((await params).id);
		if (!Number.isInteger(recipeId) || recipeId <= 0) {
			return NextResponse.json(
				{ message: "Invalid id" },
				{ status: 400 },
			);
		}

		const recipe = await prisma.coffeeRecipe.findUnique({
			where: { id: recipeId },
		});
		if (!recipe) {
			return NextResponse.json(
				{ message: "Recipe not found" },
				{ status: 404 },
			);
		}

		await prisma.coffeeRecipe.delete({ where: { id: recipeId } });

		// Delete the photo only after the recipe itself is gone
		if (recipe.photoUrl) {
			const key = getS3KeyFromUrl(recipe.photoUrl);
			if (key) await deleteS3Object(bucketName, key);
		}

		return NextResponse.json({ message: "Deleted successfully" });
	} catch (error) {
		console.error("Failed to delete recipe:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" },
			{ status: 500 },
		);
	}
}