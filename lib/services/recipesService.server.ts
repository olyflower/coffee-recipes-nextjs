import { prisma } from "@/lib/prisma";
import { Prisma } from "@/app/generated/prisma";
import { cache } from "react";
import { CoffeeRecipe } from "@/lib/types";

export type PaginatedRecipes = {
	recipes: CoffeeRecipe[];
	total: number;
};

export async function getLatestRecipes(limit = 3): Promise<CoffeeRecipe[]> {
	try {
		return await prisma.coffeeRecipe.findMany({
			take: limit,
			orderBy: { id: "desc" },
		});
	} catch (error) {
		console.error("Failed to fetch coffee recipes:", error);
		return [];
	}
}

export async function getRecipes(
	page = 1,
	limit = 6,
	search?: string,
): Promise<PaginatedRecipes> {
	const skip = (page - 1) * limit;

	const whereCondition = search
		? {
				title: {
					contains: search,
					mode: "insensitive" as const,
				},
			}
		: {};

	try {
		const [recipes, total] = await Promise.all([
			prisma.coffeeRecipe.findMany({
				where: whereCondition,
				skip: skip,
				take: limit,
				// Recipes without an order go last; the id keeps them in place
				orderBy: [{ order: "asc" }, { id: "asc" }],
			}),
			prisma.coffeeRecipe.count({
				where: whereCondition,
			}),
		]);
		return { recipes, total };
	} catch (error) {
		console.error("Failed to fetch coffee recipes:", error);
		return { recipes: [], total: 0 };
	}
}

export async function getRecipeById(id: number): Promise<CoffeeRecipe | null> {
	try {
		const recipe = await prisma.coffeeRecipe.findUnique({
			where: { id },
		});
		return recipe;
	} catch (error) {
		console.error("Failed to fetch recipe by id:", error);
		return null;
	}
}

export const getRecipeBySlug = cache(async (slug: string) => {
	return await prisma.coffeeRecipe.findFirst({
		where: { slug },
	});
});

// Other recipes that have a glass to show
export async function getSimilarRecipes(
	recipeId: number,
	limit = 3,
): Promise<CoffeeRecipe[]> {
	try {
		return await prisma.coffeeRecipe.findMany({
			where: {
				id: { not: recipeId },
				layers: { not: Prisma.DbNull },
			},
			orderBy: { id: "asc" },
			take: limit,
		});
	} catch (error) {
		console.error("Failed to fetch similar recipes:", error);
		return [];
	}
}
