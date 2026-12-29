import { Layer, LAYER_NAMES } from "@/lib/constants/drinks";

function isLayer(value: unknown): value is Layer {
	if (typeof value !== "object" || value === null) return false;

	const { type, percent } = value as Partial<Layer>;
	return (
		typeof type === "string" &&
		type in LAYER_NAMES &&
		typeof percent === "number" &&
		percent > 0
	);
}

// The database can hold any JSON here, so check it before drawing
export function parseLayers(value: unknown): Layer[] {
	return Array.isArray(value) && value.every(isLayer) ? value : [];
}

// Turns "1. Brew coffee\n2. Add milk" into a list without the numbers
export function parseSteps(text: string): string[] {
	const steps: string[] = [];

	for (const rawLine of text.split("\n")) {
		const line = rawLine.trim();
		if (!line) continue;

		const isNewStep = /^\d+[.)]\s/.test(line);

		if (isNewStep || steps.length === 0) {
			steps.push(line.replace(/^\d+[.)]\s*/, ""));
		} else {
			// A line without a number continues the previous step
			steps[steps.length - 1] += ` ${line}`;
		}
	}

	return steps;
}
