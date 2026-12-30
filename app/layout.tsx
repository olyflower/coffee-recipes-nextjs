import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Gabarito } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import Footer from "@/components/Footer/Footer";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const gabarito = Gabarito({
	subsets: ["latin"],
	variable: "--font-gabarito",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://coffee-recipes-nextjs.vercel.app"),
	title: "Coffee Recipes",
	description:
		"Website with coffee recipes for coffee lovers. Classic and unique recipes, step-by-step instructions.",
	keywords: [
		"best coffee recipes",
		"how to brew coffee at home",
		"barista secrets",
		"espresso guide",
		"coffee making tips",
	],
	icons: {
		icon: "/icon.svg",
		apple: "/icon.svg",
	},
	openGraph: {
		title: "Coffee Recipes",
		description:
			"See what goes into the cup and make it at home, step by step.",
		type: "website",
		siteName: "Coffee Recipes",
		images: [
			{
				url: "/og-image.png",
				width: 1200,
				height: 630,
				alt: "Five coffee drinks in glasses with layers of espresso, milk and foam",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
	},
};

export const viewport = {
	themeColor: "#d5e4ec",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" className={gabarito.variable} suppressHydrationWarning>
			<body className={gabarito.className}>
				<ThemeProvider>
					<SessionProviderWrapper>
						<Toaster
							position="top-right"
							toastOptions={{
								style: {
									borderRadius: "14px",
									padding: "14px 18px",
									fontSize: "0.95rem",
								},
							}}
						/>
						<main>{children}</main>
						<Footer />
					</SessionProviderWrapper>
				</ThemeProvider>
			</body>
		</html>
	);
}
