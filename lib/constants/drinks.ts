export type LayerType = "espresso" | "crema" | "water" | "milk" | "foam";

export type Layer = {
	type: LayerType;
	// How much of the glass this layer takes, in percent
	percent: number;
};

export const LAYER_NAMES: Record<LayerType, string> = {
	espresso: "Espresso",
	crema: "Crema",
	water: "Hot water",
	milk: "Steamed milk",
	foam: "Milk foam",
};

export type Drink = {
	name: string;
	description: string;
	// From the top of the glass to the bottom
	layers: Layer[];
};

// The proportions are approximate: every coffee shop has its own
export const DRINKS: Drink[] = [
	{
		name: "Espresso",
		description: "A short, strong shot. The golden layer on top is crema.",
		layers: [
			{ type: "crema", percent: 5 },
			{ type: "espresso", percent: 20 },
		],
	},
	{
		name: "Americano",
		description: "Espresso stretched with hot water: longer and softer.",
		layers: [
			{ type: "water", percent: 56 },
			{ type: "espresso", percent: 24 },
		],
	},
	{
		name: "Flat white",
		description:
			"More coffee than a latte, with a very thin layer of silky microfoam.",
		layers: [
			{ type: "foam", percent: 5 },
			{ type: "milk", percent: 46 },
			{ type: "espresso", percent: 24 },
		],
	},
	{
		name: "Cappuccino",
		description:
			"The classic balance: equal parts of espresso, steamed milk and airy foam.",
		layers: [
			{ type: "foam", percent: 28 },
			{ type: "milk", percent: 28 },
			{ type: "espresso", percent: 28 },
		],
	},
	{
		name: "Latte",
		description:
			"Mild and milky, with a thin layer of foam that is perfect for latte art.",
		layers: [
			{ type: "foam", percent: 9 },
			{ type: "milk", percent: 62 },
			{ type: "espresso", percent: 21 },
		],
	},
];
