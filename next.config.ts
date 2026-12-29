import type { NextConfig } from "next";

const bucketName = process.env.AWS_BUCKET_NAME;
const region = process.env.AWS_REGION;

const securityHeaders = [
	// Do not let other sites show this one inside an iframe
	{
		key: "Content-Security-Policy",
		value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
	},
	{ key: "X-Frame-Options", value: "DENY" },
	// Do not let the browser guess the file type from its content
	{ key: "X-Content-Type-Options", value: "nosniff" },
	// Send other sites only the domain, not the full address
	{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
	// The site does not use these features, so nobody can ask for them
	{
		key: "Permissions-Policy",
		value: "camera=(), microphone=(), geolocation=()",
	},
];

const nextConfig: NextConfig = {
	poweredByHeader: false,
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: `${bucketName}.s3.${region}.amazonaws.com`,
				port: "",
				pathname: "/**",
			},
		],
	},
	async headers() {
		return [{ source: "/(.*)", headers: securityHeaders }];
	},
};

export default nextConfig;
