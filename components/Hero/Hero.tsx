"use client";

import { useState } from "react";
import Link from "next/link";
import Glass from "@/components/Glass/Glass";
import { DRINKS, LAYER_NAMES } from "@/lib/constants/drinks";
import styles from "./Hero.module.css";

export default function Hero() {
	const [selectedName, setSelectedName] = useState("Cappuccino");
	const selected =
		DRINKS.find((drink) => drink.name === selectedName) ?? DRINKS[0];

	return (
		<>
			<section className={styles.hero}>
				<div className={styles.intro}>
					<h1>See what goes into the cup</h1>
					<p>
						Pick a drink to see how much espresso, milk and foam it
						needs, then make it at home.
					</p>
				</div>

				<div className={styles.drinks}>
					{DRINKS.map((drink) => (
						<button
							key={drink.name}
							type="button"
							className={styles.drink}
							aria-pressed={drink.name === selected.name}
							onClick={() => setSelectedName(drink.name)}
						>
							<span className={styles.name}>{drink.name}</span>
							<span className={styles.smallGlass}>
								<Glass layers={drink.layers} />
							</span>
						</button>
					))}
				</div>

				{/* Phones show one glass with labels instead of five */}
				<div className={styles.selectedGlass}>
					<Glass layers={selected.layers} showLabels />
				</div>
			</section>

			<section className={styles.panel}>
				<div className={styles.panelContent}>
					<div aria-live="polite">
						<h2>{selected.name}</h2>
						<p>{selected.description}</p>
					</div>
					<ul className={styles.legend}>
						{selected.layers.map((layer) => (
							<li key={layer.type}>
								<span
									className={styles.dot}
									style={{
										backgroundColor: `var(--layer-${layer.type})`,
									}}
								/>
								{LAYER_NAMES[layer.type]}
							</li>
						))}
					</ul>
					<Link href="/recipes" className="btnPrimary">
						All recipes
					</Link>
				</div>
			</section>
		</>
	);
}
