"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { editRecipe } from "@/lib/services/recipesService.client";
import { validateImageFile } from "@/lib/validators/inputValidator";
import { CoffeeRecipe } from "@/lib/types";
import styles from "./EditRecipeForm.module.css";

interface FormValues {
	id: number;
	title: string;
	description: string;
	steps: string;
	photo?: FileList;
}

interface Props {
	recipe: CoffeeRecipe;
}

export default function EditRecipeForm({ recipe }: Props) {
	const router = useRouter();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<FormValues>({
		defaultValues: {
			id: recipe.id,
			title: recipe.title,
			description: recipe.description,
			steps: recipe.steps,
		},
	});

	const onSubmit: SubmitHandler<FormValues> = async (data) => {
		try {
			const formData = new FormData();
			formData.append("id", data.id.toString());
			formData.append("title", data.title);
			formData.append("description", data.description);
			formData.append("steps", data.steps);

			// No new file means the server keeps the current photo
			if (data.photo?.[0]) {
				formData.append("photo", data.photo[0]);
			}

			await editRecipe(formData);
			router.push("/recipes");
		} catch (err) {
			console.error("Failed to edit recipe", err);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
			<h1 className={styles.title}>Edit recipe</h1>
			<div className={styles.inputGroup}>
				<input
					{...register("title", {
						required: "Title is required",
					})}
					type="text"
					placeholder="Recipe title"
				/>
				{errors.title && (
					<p className={styles.error}>{errors.title.message}</p>
				)}
			</div>

			<div className={styles.inputGroup}>
				<textarea
					{...register("description", {
						required: "Description is required",
					})}
					placeholder="Description (brief summary)"
				/>
				{errors.description && (
					<p className={styles.error}>{errors.description.message}</p>
				)}
			</div>

			<div className={styles.inputGroup}>
				<textarea
					{...register("steps", {
						required: "Steps are required",
					})}
					placeholder="Cooking steps (detailed instructions)"
				/>
				{errors.steps && (
					<p className={styles.error}>{errors.steps.message}</p>
				)}
			</div>

			<div className={styles.fileInputGroup}>
				<label className={styles.fileLabel}>Recipe Photo</label>
				<input
					type="file"
					accept="image/*"
					{...register("photo", {
						validate: (files) => validateImageFile(files?.[0]),
					})}
				/>
				{errors.photo && (
					<p className={styles.error}>{errors.photo.message}</p>
				)}
			</div>

			<div className={styles.actions}>
				<button
					type="submit"
					disabled={isSubmitting}
					className="btnPrimary"
				>
					{isSubmitting ? "Saving..." : "Save Recipe"}
				</button>
			</div>
		</form>
	);
}
