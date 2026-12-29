import { describe, expect, it } from "vitest";
import { detectImageType } from "@/lib/validators/imageType";

describe("detectImageType", () => {
	it("recognizes a JPEG by its first bytes", () => {
		const bytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);

		expect(detectImageType(bytes)?.contentType).toBe("image/jpeg");
	});

	it("recognizes a PNG by its first bytes", () => {
		const bytes = new Uint8Array([
			0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
		]);

		expect(detectImageType(bytes)?.contentType).toBe("image/png");
	});

	it("rejects HTML and empty files", () => {
		const html = new TextEncoder().encode("<h1>Hello</h1>");

		expect(detectImageType(html)).toBeNull();
		expect(detectImageType(new Uint8Array())).toBeNull();
	});
});
