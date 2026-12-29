export type ImageType = {
	extension: "jpg" | "png";
	contentType: "image/jpeg" | "image/png";
};

// The first bytes that every real file of this type starts with
const JPEG_SIGNATURE = [0xff, 0xd8, 0xff];
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function startsWith(bytes: Uint8Array, signature: number[]) {
	return signature.every((byte, index) => bytes[index] === byte);
}

export function detectImageType(bytes: Uint8Array): ImageType | null {
	if (startsWith(bytes, JPEG_SIGNATURE)) {
		return { extension: "jpg", contentType: "image/jpeg" };
	}
	if (startsWith(bytes, PNG_SIGNATURE)) {
		return { extension: "png", contentType: "image/png" };
	}
	return null;
}
