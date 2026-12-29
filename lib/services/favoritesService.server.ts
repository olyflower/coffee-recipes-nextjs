import { prisma } from "@/lib/prisma";

export async function isFavorite(userId: number, recipeId: number) {
	try {
		const favorite = await prisma.favorite.findUnique({
			where: {
				userId_recipeId: {
					userId,
					recipeId,
				},
			},
		});

		return Boolean(favorite);
	} catch (error) {
		console.error("Failed to check favorite:", error);
		return false;
	}
}

export async function addFavorite(userId: number, recipeId: number) {
	// Adding the same recipe twice is fine: the existing row stays as is
	await prisma.favorite.upsert({
		where: { userId_recipeId: { userId, recipeId } },
		create: { userId, recipeId },
		update: {},
	});
}

export async function removeFavorite(userId: number, recipeId: number) {
	// Unlike delete, deleteMany does not fail if the row is already gone
	await prisma.favorite.deleteMany({
		where: { userId, recipeId },
	});
}

export async function getUserFavorites(userId: number) {
	try {
		return await prisma.favorite.findMany({
			where: {
				userId,
			},
			include: {
				recipe: true,
			},
			orderBy: {
				createdAt: "desc",
			},
		});
	} catch (error) {
		console.error("Failed to fetch favorites:", error);
		return [];
	}
}
