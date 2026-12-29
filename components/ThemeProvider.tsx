"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { PropsWithChildren } from "react";

export function ThemeProvider({ children }: PropsWithChildren) {
	return (
		<NextThemesProvider
			attribute="data-theme"
			defaultTheme="light"
			enableSystem={false}
			storageKey="coffee-theme"
		>
			{children}
		</NextThemesProvider>
	);
}
