import { getFacts } from "@/lib/services/factsService";
import styles from "./Facts.module.css";

export default async function Facts() {
	const facts = await getFacts();

	if (facts.length === 0) return null;

	return (
		<section className={styles.section}>
			<div className={styles.container}>
				<h2>Good to know about coffee</h2>
				<div className={styles.facts}>
					{facts.map((fact) => (
						<div key={fact.id}>
							<h3>{fact.title}</h3>
							<p>{fact.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
