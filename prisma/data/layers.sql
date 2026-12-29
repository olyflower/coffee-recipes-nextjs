-- Proportions of the drinks, from the top of the glass to the bottom.
-- Safe to run again: it only sets the same values.
UPDATE "CoffeeRecipe" AS recipe
SET "layers" = drink.layers::jsonb
FROM (
	VALUES
		('espresso-28', '[{"type":"crema","percent":5},{"type":"espresso","percent":20}]'),
		('ristretto-mx4y4', '[{"type":"crema","percent":4},{"type":"espresso","percent":12}]'),
		('lungo-eqx4k', '[{"type":"crema","percent":5},{"type":"espresso","percent":36}]'),
		('americano-60', '[{"type":"water","percent":56},{"type":"espresso","percent":24}]'),
		('macchiato-62', '[{"type":"foam","percent":7},{"type":"espresso","percent":22}]'),
		('flat-white-27', '[{"type":"foam","percent":5},{"type":"milk","percent":46},{"type":"espresso","percent":24}]'),
		('cappuccino-0m52g', '[{"type":"foam","percent":28},{"type":"milk","percent":28},{"type":"espresso","percent":28}]'),
		('latte-58', '[{"type":"foam","percent":9},{"type":"milk","percent":62},{"type":"espresso","percent":21}]'),
		('piccolo-latte-qb3nn', '[{"type":"foam","percent":5},{"type":"milk","percent":28},{"type":"espresso","percent":16}]')
) AS drink(slug, layers)
WHERE recipe."slug" = drink.slug;