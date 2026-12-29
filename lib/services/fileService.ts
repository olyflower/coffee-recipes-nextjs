import { randomUUID } from "node:crypto";
import {
	S3Client,
	PutObjectCommand,
	DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { MAX_FILE_SIZE } from "@/lib/constants/constants";
import { detectImageType } from "@/lib/validators/imageType";
import { ValidationError } from "@/lib/validators/inputValidator";

const region = process.env.AWS_REGION;
const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
const bucketName = process.env.AWS_BUCKET_NAME;

if (!region || !accessKeyId || !secretAccessKey || !bucketName) {
	throw new Error("AWS environment variables are not set properly");
}

const s3 = new S3Client({
	region,
	credentials: { accessKeyId, secretAccessKey },
});

export async function uploadFileToS3(file: File): Promise<string> {
	try {
		if (file.size > MAX_FILE_SIZE) {
			throw new Error(
				`File is too large. Max size: ${Math.round(
					MAX_FILE_SIZE / 1024,
				)} KB.`,
			);
		}

		const buffer = Buffer.from(await file.arrayBuffer());

		// Trust the file content, not the name or type sent by the browser
		const imageType = detectImageType(buffer);
		if (!imageType) {
			throw new ValidationError(
				"The file is not a valid JPG or PNG image",
			);
		}

		const fileName = `${randomUUID()}.${imageType.extension}`;

		await s3.send(
			new PutObjectCommand({
				Bucket: bucketName,
				Key: fileName,
				Body: buffer,
				ContentType: imageType.contentType,
			}),
		);

		return `https://${bucketName}.s3.${region}.amazonaws.com/${fileName}`;
	} catch (error) {
		console.error("Failed to upload file to S3:", error);
		throw error;
	}
}

export async function deleteS3Object(bucket: string, key: string) {
	try {
		await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
	} catch (error) {
		console.error(error);
	}
}

export function getS3KeyFromUrl(url: string): string | null {
	if (!url || url.startsWith("/images/default.jpg")) {
		return null;
	}
	try {
		// Old file names may contain encoded characters, e.g. Cyrillic
		return decodeURIComponent(new URL(url).pathname.slice(1)) || null;
	} catch (err) {
		console.error("Invalid key for getS3KeyFromUrl:", url, err);
		return null;
	}
}
