"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import styles from "./GoogleAuthButton.module.css";

export default function GoogleAuthButton() {
	const { data: session, status } = useSession();

	// Keep the place while we do not know yet whether the user is signed in
	if (status === "loading") {
		return <div className={styles.placeholder} />;
	}

	if (session) {
		return (
			<button
				onClick={() => signOut()}
				className={styles.btn}
				title={`Signed in as ${session.user?.name}`}
			>
				Log out
			</button>
		);
	}

	return (
		<button
			onClick={() => signIn("google", { callbackUrl: "/" })}
			className={styles.btn}
		>
			Log in
		</button>
	);
}
