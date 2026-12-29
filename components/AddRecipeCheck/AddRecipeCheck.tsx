"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import LoginButton from "@/components/LoginButton/LoginButton";

export default function AddRecipeCheck() {
	const { data: session } = useSession();

	if (!session?.user) {
		return (
			<LoginButton callbackUrl="/add-recipe">
				Log in to add a recipe
			</LoginButton>
		);
	}

	return (
		<Link href="/add-recipe" className="btnPrimary">
			Add your recipe
		</Link>
	);
}
