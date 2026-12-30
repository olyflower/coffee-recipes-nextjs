import type { Metadata } from "next";
import Hero from "@/components/Hero/Hero";
import LatestRecipes from "@/components/LatestRecipes/LatestRecipes";
import Facts from "@/components/Facts/Facts";

export const metadata: Metadata = {
	alternates: {
		canonical: "/",
	},
};

// Rebuild the page at most once a minute, so new recipes appear on it
export const revalidate = 60;

export default function Page() {
	return (
		<>
			<Hero />
			<LatestRecipes />
			<Facts />
		</>
	);
}
