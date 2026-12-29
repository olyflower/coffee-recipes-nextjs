import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/services/authService";
import { getRecipeById } from "@/lib/services/recipesService.server";
import {
	addFavorite,
	removeFavorite,
} from "@/lib/services/favoritesService.server";

async function readRecipeId(req: NextRequest) {
	// Broken JSON is treated the same as a missing id
	const body = await req.json().catch(() => null);
	const recipeId = Number(body?.recipeId);

	return Number.isInteger(recipeId) && recipeId > 0 ? recipeId : null;
}

export async function POST(req: NextRequest) {
	try {
		const session = await getSession();
		if (!session?.user?.id) {
			return NextResponse.json(
				{ message: "Unauthorized" },
				{ status: 401 },
			);
		}

		const recipeId = await readRecipeId(req);
		if (!recipeId) {
			return NextResponse.json(
				{ message: "Invalid recipe id" },
				{ status: 400 },
			);
		}

		if (!(await getRecipeById(recipeId))) {
			return NextResponse.json(
				{ message: "Recipe not found" },
				{ status: 404 },
			);
		}

		await addFavorite(Number(session.user.id), recipeId);

		return NextResponse.json({ isFavorite: true });
	} catch (error) {
		console.error("Failed to add favorite:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" },
			{ status: 500 },
		);
	}
}

export async function DELETE(req: NextRequest) {
	try {
		const session = await getSession();
		if (!session?.user?.id) {
			return NextResponse.json(
				{ message: "Unauthorized" },
				{ status: 401 },
			);
		}

		const recipeId = await readRecipeId(req);
		if (!recipeId) {
			return NextResponse.json(
				{ message: "Invalid recipe id" },
				{ status: 400 },
			);
		}

		await removeFavorite(Number(session.user.id), recipeId);

		return NextResponse.json({ isFavorite: false });
	} catch (error) {
		console.error("Failed to remove favorite:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" },
			{ status: 500 },
		);
	}
}
