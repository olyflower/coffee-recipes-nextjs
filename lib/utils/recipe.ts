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

// "1. " or "2)" at the start of a line, but not "1.5 oz"
const STEP_NUMBER = /^\d+[.)](?!\d)\s*/;

// Turns "1. Brew coffee\n2. Add milk" into a list without the numbers
export function parseSteps(text: string): string[] {
	const lines = text
		.split("\n")
		.map((line) => line.trim())
		.filter((line) => line !== "");

	// Without numbers every line is a step
	if (!lines.some((line) => STEP_NUMBER.test(line))) {
		return lines;
	}

	const steps: string[] = [];
	for (const line of lines) {
		if (STEP_NUMBER.test(line) || steps.length === 0) {
			steps.push(line.replace(STEP_NUMBER, ""));
		} else {
			// A line without a number continues the previous step
			steps[steps.length - 1] += ` ${line}`;
		}
	}
	return steps;
}
