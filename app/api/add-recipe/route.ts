import { NextRequest, NextResponse } from "next/server";
import slugify from "slugify";
import { getCurrentUser } from "@/lib/services/authService";
import {
	parseRecipeForm,
	ValidationError,
} from "@/lib/validators/inputValidator";
import { uploadFileToS3 } from "@/lib/services/fileService";
import { prisma } from "@/lib/prisma";
import { MAX_RECIPES_PER_DAY } from "@/lib/constants/constants";

export async function POST(req: NextRequest) {
	try {
		const user = await getCurrentUser();
		if (!user) {
			return NextResponse.json(
				{ message: "User not authenticated" },
				{ status: 401 },
			);
		}

		if (!user.isAdmin) {
			const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
			const recentRecipes = await prisma.coffeeRecipe.count({
				where: { userId: user.id, createdAt: { gte: dayAgo } },
			});

			if (recentRecipes >= MAX_RECIPES_PER_DAY) {
				return NextResponse.json(
					{
						message: `You can add up to ${MAX_RECIPES_PER_DAY} recipes per day. Please try again later`,
					},
					{ status: 429 },
				);
			}
		}

		const { title, description, steps, photo } = parseRecipeForm(
			await req.formData(),
		);

		const photoUrl = photo
			? await uploadFileToS3(photo)
			: "/images/default.jpg";

		// A title with only symbols or emoji gives an empty slug
		const baseSlug =
			slugify(title, { lower: true, strict: true }) || "recipe";
		const slug = `${baseSlug}-${Math.random().toString(36).substring(2, 7)}`;

		const recipe = await prisma.coffeeRecipe.create({
			data: {
				title,
				slug,
				description,
				steps,
				photoUrl,
				userId: user.id,
			},
		});

		return NextResponse.json(recipe, { status: 201 });
	} catch (error) {
		if (error instanceof ValidationError) {
			return NextResponse.json(
				{ message: error.message },
				{ status: 400 },
			);
		}

		console.error("Failed to add recipe:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" },
			{ status: 500 },
		);
	}
}
