"use client";

import type { ReactNode } from "react";
import { signIn } from "next-auth/react";

type LoginButtonProps = {
	// Where to go after signing in
	callbackUrl: string;
	children: ReactNode;
};

export default function LoginButton({
	callbackUrl,
	children,
}: LoginButtonProps) {
	return (
		<button
			type="button"
			className="btnPrimary"
			onClick={() => signIn("google", { callbackUrl })}
		>
			{children}
		</button>
	);
}
