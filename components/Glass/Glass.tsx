import { Layer, LAYER_NAMES } from "@/lib/constants/drinks";
import styles from "./Glass.module.css";

type GlassProps = {
	layers: Layer[];
	size?: "small" | "medium" | "large";
	showLabels?: boolean;
};

export default function Glass({
	layers,
	size = "medium",
	showLabels = false,
}: GlassProps) {
	return (
		<div className={`${styles.wrapper} ${styles[size]}`}>
			<div className={styles.glass} aria-hidden="true">
				{layers.map((layer) => (
					<div
						key={layer.type}
						className={styles.layer}
						style={{
							height: `${layer.percent}%`,
							backgroundColor: `var(--layer-${layer.type})`,
						}}
					/>
				))}
			</div>

			{showLabels && (
				<ul className={styles.labels}>
					{layers.map((layer) => (
						<li
							key={layer.type}
							style={{ height: `${layer.percent}%` }}
						>
							{LAYER_NAMES[layer.type]}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
