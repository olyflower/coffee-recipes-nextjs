"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { addRecipe, editRecipe } from "@/lib/services/recipesService.client";
import { validateImageFile } from "@/lib/validators/inputValidator";
import {
	MAX_DESCRIPTION_LENGTH,
	MAX_STEPS_LENGTH,
	MAX_TITLE_LENGTH,
} from "@/lib/constants/constants";
import { CoffeeRecipe } from "@/lib/types";
import styles from "./RecipeForm.module.css";

type FormValues = {
	title: string;
	description: string;
	steps: string;
	photo?: FileList;
};

type RecipeFormProps = {
	// With a recipe the form edits it, without one it adds a new recipe
	recipe?: CoffeeRecipe;
};

// The same limits as on the server
function textRules(maxLength: number) {
	return {
		validate: (value: string) =>
			value.trim() !== "" || "Please fill in this field",
		maxLength: {
			value: maxLength,
			message: `The text is too long. Maximum: ${maxLength} characters`,
		},
	};
}

export default function RecipeForm({ recipe }: RecipeFormProps) {
	const router = useRouter();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitting },
	} = useForm<FormValues>({
		defaultValues: {
			title: recipe?.title ?? "",
			description: recipe?.description ?? "",
			steps: recipe?.steps ?? "",
		},
	});

	const onSubmit: SubmitHandler<FormValues> = async (data) => {
		const formData = new FormData();
		formData.append("title", data.title);
		formData.append("description", data.description);
		formData.append("steps", data.steps);

		// No new file means the server keeps the current photo
		if (data.photo?.[0]) {
			formData.append("photo", data.photo[0]);
		}
		if (recipe) {
			formData.append("id", String(recipe.id));
		}

		try {
			const saved = recipe
				? await editRecipe(formData)
				: await addRecipe(formData);

			toast.success("Recipe saved");
			router.push(`/recipes/${saved.slug}`);
		} catch (error) {
			setError("root.server", {
				message:
					error instanceof Error
						? error.message
						: "Something went wrong",
			});
		}
	};

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className={styles.form}
			noValidate
		>
			<div className={styles.field}>
				<label htmlFor="title">Name</label>
				<input
					id="title"
					type="text"
					aria-invalid={!!errors.title}
					aria-describedby="title-error"
					{...register("title", textRules(MAX_TITLE_LENGTH))}
				/>
				<p id="title-error" className={styles.error}>
					{errors.title?.message}
				</p>
			</div>

			<div className={styles.field}>
				<label htmlFor="description">Short description</label>
				<textarea
					id="description"
					rows={3}
					aria-invalid={!!errors.description}
					aria-describedby="description-error"
					{...register(
						"description",
						textRules(MAX_DESCRIPTION_LENGTH),
					)}
				/>
				<p id="description-error" className={styles.error}>
					{errors.description?.message}
				</p>
			</div>

			<div className={styles.field}>
				<label htmlFor="steps">Steps</label>
				<p id="steps-hint" className={styles.hint}>
					Write every step on a new line.
				</p>
				<textarea
					id="steps"
					rows={8}
					aria-invalid={!!errors.steps}
					aria-describedby="steps-hint steps-error"
					{...register("steps", textRules(MAX_STEPS_LENGTH))}
				/>
				<p id="steps-error" className={styles.error}>
					{errors.steps?.message}
				</p>
			</div>

			<div className={styles.field}>
				<label htmlFor="photo">Photo</label>
				<p id="photo-hint" className={styles.hint}>
					JPG or PNG, up to 200 KB.{" "}
					{recipe && "Leave it empty to keep the current photo."}
				</p>
				<input
					id="photo"
					type="file"
					accept="image/jpeg,image/png"
					aria-invalid={!!errors.photo}
					aria-describedby="photo-hint photo-error"
					{...register("photo", {
						validate: (files) => validateImageFile(files?.[0]),
					})}
				/>
				<p id="photo-error" className={styles.error}>
					{errors.photo?.message}
				</p>
			</div>

			{/* The answer from the server, for example the daily limit */}
			<p className={styles.serverError} role="alert">
				{errors.root?.server?.message}
			</p>

			<button
				type="submit"
				className="btnPrimary"
				disabled={isSubmitting}
			>
				{isSubmitting ? "Saving..." : "Save recipe"}
			</button>
		</form>
	);
}
