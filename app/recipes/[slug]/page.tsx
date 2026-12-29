import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
	getRecipeBySlug,
	getSimilarRecipes,
} from "@/lib/services/recipesService.server";
import { isFavorite } from "@/lib/services/favoritesService.server";
import { parseLayers, parseSteps } from "@/lib/utils/recipe";
import FavoriteButton from "@/components/FavoriteButton/FavoriteButton";
import Glass from "@/components/Glass/Glass";
import styles from "./page.module.css";

type PageProps = {
	params: Promise<{ slug: string }>;
};

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const recipe = await getRecipeBySlug(slug);

	if (!recipe) {
		return { title: "Recipe not found | Coffee Recipes" };
	}

	const title = `${recipe.title} | Coffee Recipes`;
	const description = recipe.description.slice(0, 140);

	return {
		title,
		description,
		alternates: {
			canonical: `/recipes/${recipe.slug}`,
		},
		openGraph: {
			title,
			description,
			images: [recipe.photoUrl || "/images/default.jpg"],
		},
	};
}

export default async function RecipePage({ params }: PageProps) {
	const { slug } = await params;
	const recipe = await getRecipeBySlug(slug);

	if (!recipe) {
		notFound();
	}

	const layers = parseLayers(recipe.layers);
	const steps = parseSteps(recipe.steps);
	const hasGlass = layers.length > 0;

	const [session, similar] = await Promise.all([
		getServerSession(authOptions),
		hasGlass ? getSimilarRecipes(recipe.id) : [],
	]);

	const favorite = session?.user?.id
		? await isFavorite(Number(session.user.id), recipe.id)
		: false;

	const photo = (
		<div className={styles.photo}>
			<Image
				src={recipe.photoUrl || "/images/default.jpg"}
				alt={recipe.title}
				fill
				// Without a glass the photo is at the top, so load it first
				preload={!hasGlass}
				sizes="(max-width: 860px) 100vw, 480px"
			/>
		</div>
	);

	return (
		<>
			<section className={styles.top}>
				<div className={styles.intro}>
					<Link href="/recipes" className={styles.back}>
						Back to recipes
					</Link>
					<h1>{recipe.title}</h1>
					<p>{recipe.description}</p>
					<FavoriteButton
						recipeId={recipe.id}
						initialFavorite={favorite}
					/>
				</div>

				{hasGlass ? (
					<div className={styles.glass}>
						<Glass layers={layers} size="large" showLabels />
					</div>
				) : (
					photo
				)}
			</section>

			<section className={styles.howTo}>
				<div className={styles.howToContent}>
					{hasGlass && photo}
					<div className={styles.steps}>
						<h2>How to make it</h2>
						<ol>
							{steps.map((step, index) => (
								<li key={index}>{step}</li>
							))}
						</ol>
					</div>
				</div>
			</section>

			{similar.length > 0 && (
				<section className={styles.similar}>
					<h2>Same ingredients, different balance</h2>
					<div className={styles.similarList}>
						{similar.map((item) => (
							<Link key={item.id} href={`/recipes/${item.slug}`}>
								<Glass
									layers={parseLayers(item.layers)}
									size="small"
								/>
								<span>{item.title}</span>
							</Link>
						))}
					</div>
				</section>
			)}
		</>
	);
}
