import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/services/authService";
import { prisma } from "@/lib/prisma";
import {
	uploadFileToS3,
	deleteS3Object,
	getS3KeyFromUrl,
} from "@/lib/services/fileService";
import {
	parseRecipeForm,
	ValidationError,
} from "@/lib/validators/inputValidator";

const bucketName = process.env.AWS_BUCKET_NAME!;

export async function PATCH(req: NextRequest) {
	try {
		const session = await getSession();

		if (!session?.user?.isAdmin) {
			return NextResponse.json(
				{ message: "Access denied" },
				{ status: 403 },
			);
		}

		const formData = await req.formData();

		const recipeId = Number(formData.get("id"));
		if (!Number.isInteger(recipeId) || recipeId <= 0) {
			throw new ValidationError("Invalid id");
		}

		const { title, description, steps, photo } = parseRecipeForm(formData);

		const recipe = await prisma.coffeeRecipe.findUnique({
			where: { id: recipeId },
		});
		if (!recipe) {
			return NextResponse.json(
				{ message: "Recipe not found" },
				{ status: 404 },
			);
		}

		const photoUrl = photo ? await uploadFileToS3(photo) : recipe.photoUrl;

		const updatedRecipe = await prisma.coffeeRecipe.update({
			where: { id: recipeId },
			data: { title, description, steps, photoUrl },
		});

		// Delete the old photo only after the recipe points to the new one
		if (photo && recipe.photoUrl) {
			const oldKey = getS3KeyFromUrl(recipe.photoUrl);
			if (oldKey) await deleteS3Object(bucketName, oldKey);
		}

		return NextResponse.json(updatedRecipe);
	} catch (error) {
		if (error instanceof ValidationError) {
			return NextResponse.json(
				{ message: error.message },
				{ status: 400 },
			);
		}

		console.error("Failed to update recipe:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" },
			{ status: 500 },
		);
	}
}
