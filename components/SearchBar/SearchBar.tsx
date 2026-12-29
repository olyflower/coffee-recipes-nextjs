"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import styles from "./SearchBar.module.css";

export default function SearchBar() {
	const search = useSearchParams().get("search") || "";

	// The key resets the field whenever the search in the URL changes
	return <SearchForm key={search} initialQuery={search} />;
}

function SearchForm({ initialQuery }: { initialQuery: string }) {
	const router = useRouter();
	const [query, setQuery] = useState(initialQuery);

	const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		const trimmedQuery = query.trim();

		if (trimmedQuery) {
			router.push(`/recipes?search=${encodeURIComponent(trimmedQuery)}`);
		} else {
			router.push("/recipes");
		}
	};

	return (
		<form onSubmit={handleSubmit} className={styles.searchBox}>
			<input
				type="text"
				placeholder="Search recipes"
				aria-label="Search recipes"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				className={styles.input}
			/>
			<button type="submit" className={styles.button} aria-label="Search">
				<Search size={18} strokeWidth={2.5} />
			</button>
		</form>
	);
}
