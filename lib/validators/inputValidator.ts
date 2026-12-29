import {
	MAX_FILE_SIZE,
	ALLOWED_IMAGE_EXTENSIONS,
	MAX_TITLE_LENGTH,
	MAX_DESCRIPTION_LENGTH,
	MAX_STEPS_LENGTH,
} from "@/lib/constants/constants";

// Thrown when the user sent wrong data, so the API can answer 400, not 500
export class ValidationError extends Error {}

export function validateImageFile(file?: File | null): true | string {
	if (!file) return true;

	if (file.size > MAX_FILE_SIZE) {
		return `File is too large. Maximum allowed size is: ${Math.round(
			MAX_FILE_SIZE / 1024,
		)} KB.`;
	}

	const extension = file.name.split(".").pop()?.toLowerCase();
	if (!extension || !ALLOWED_IMAGE_EXTENSIONS.includes(extension)) {
		return `Only the following formats are allowed: ${ALLOWED_IMAGE_EXTENSIONS.join(
			", ",
		)}`;
	}

	return true;
}

function readText(formData: FormData, field: string, maxLength: number) {
	const value = formData.get(field);
	const text = typeof value === "string" ? value.trim() : "";

	if (!text) {
		throw new ValidationError("Please fill in all fields");
	}
	if (text.length > maxLength) {
		throw new ValidationError(
			`The ${field} is too long. Maximum: ${maxLength} characters`,
		);
	}
	return text;
}

function readPhoto(formData: FormData) {
	const value = formData.get("photo");
	const photo = value instanceof File && value.size > 0 ? value : null;

	const result = validateImageFile(photo);
	if (result !== true) {
		throw new ValidationError(result);
	}
	return photo;
}

export function parseRecipeForm(formData: FormData) {
	return {
		title: readText(formData, "title", MAX_TITLE_LENGTH),
		description: readText(formData, "description", MAX_DESCRIPTION_LENGTH),
		steps: readText(formData, "steps", MAX_STEPS_LENGTH),
		photo: readPhoto(formData),
	};
}
