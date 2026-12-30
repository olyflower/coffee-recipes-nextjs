import type { Metadata } from "next";
import PageLayout from "@/components/PageLayout/PageLayout";
import styles from "./page.module.css";

export const metadata: Metadata = {
	title: "About | Coffee Recipes",
	description:
		"A learning project for coffee lovers: recipes, drink proportions and the technologies behind the site.",
	alternates: {
		canonical: "/about",
	},
};

const features = [
	"See how much espresso, milk and foam goes into a drink",
	"Search recipes by name",
	"Log in with Google and save your favorites",
	"Add your own recipes with photos",
	"Edit and delete recipes as an admin",
	"Switch between the light and dark theme",
];

const technologies = [
	{ name: "Next.js", url: "https://nextjs.org/" },
	{ name: "TypeScript", url: "https://www.typescriptlang.org/" },
	{ name: "Prisma", url: "https://www.prisma.io/" },
	{ name: "PostgreSQL", url: "https://www.postgresql.org/" },
	{ name: "Supabase", url: "https://supabase.com/" },
	{ name: "NextAuth.js", url: "https://next-auth.js.org/" },
	{ name: "AWS S3", url: "https://aws.amazon.com/s3/" },
	{ name: "Vitest", url: "https://vitest.dev/" },
	{ name: "Vercel", url: "https://vercel.com/" },
];

export default function AboutPage() {
	return (
		<PageLayout title="About the project">
			<p className={styles.intro}>
				Coffee Recipes is a learning project for people who love coffee.
				It shows what a drink is made of and how to make it at home,
				step by step.
			</p>

			<div className={styles.columns}>
				<section>
					<h2>What you can do here</h2>
					<ul className={styles.features}>
						{features.map((feature) => (
							<li key={feature}>{feature}</li>
						))}
					</ul>
				</section>

				<section>
					<h2>Built with</h2>
					<ul className={styles.technologies}>
						{technologies.map((technology) => (
							<li key={technology.name}>
								<a
									href={technology.url}
									target="_blank"
									rel="noopener noreferrer"
								>
									{technology.name}
								</a>
							</li>
						))}
					</ul>
				</section>
			</div>
		</PageLayout>
	);
}
