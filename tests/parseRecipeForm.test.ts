import { describe, expect, it } from "vitest";
import { MAX_FILE_SIZE, MAX_TITLE_LENGTH } from "@/lib/constants/constants";
import {
	parseRecipeForm,
	ValidationError,
} from "@/lib/validators/inputValidator";

// A valid form; each test changes only the field it checks
function createForm(changes: Record<string, string | File> = {}) {
	const fields = {
		title: "Latte",
		description: "Coffee with milk",
		steps: "Mix and enjoy",
		...changes,
	};

	const formData = new FormData();
	for (const [name, value] of Object.entries(fields)) {
		formData.append(name, value);
	}
	return formData;
}

describe("parseRecipeForm", () => {
	it("returns trimmed values", () => {
		const recipe = parseRecipeForm(createForm({ title: "  Latte  " }));

		expect(recipe.title).toBe("Latte");
		expect(recipe.photo).toBeNull();
	});

	it("rejects a title made of spaces", () => {
		expect(() => parseRecipeForm(createForm({ title: "   " }))).toThrow(
			ValidationError,
		);
	});

	it("allows a title of the maximum length but not longer", () => {
		const longest = "a".repeat(MAX_TITLE_LENGTH);

		expect(parseRecipeForm(createForm({ title: longest })).title).toBe(
			longest,
		);
		expect(() =>
			parseRecipeForm(createForm({ title: longest + "a" })),
		).toThrow("The title is too long");
	});

	it("rejects a photo with a wrong extension", () => {
		const photo = new File(["text"], "page.html");

		expect(() => parseRecipeForm(createForm({ photo }))).toThrow(
			"Only the following formats are allowed",
		);
	});

	it("rejects a photo that is too large", () => {
		const photo = new File(
			[new Uint8Array(MAX_FILE_SIZE + 1)],
			"photo.jpg",
		);

		expect(() => parseRecipeForm(createForm({ photo }))).toThrow(
			"File is too large",
		);
	});
});
