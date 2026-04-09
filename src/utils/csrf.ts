import crypto from "node:crypto";

const csrfTokenName =
	process.env.NODE_ENV === "production" ? "next-x_x" : "csrf-token";

export class CSRF {
	private static readonly CSRF_SECRET_LENGTH = 32;

	static generateSecret(): string {
		return crypto.randomBytes(CSRF.CSRF_SECRET_LENGTH).toString("hex");
	}

	static generateToken(secret: string): string {
		return crypto
			.createHmac("sha256", secret)
			.update(csrfTokenName)
			.digest("hex");
	}

	static verifyToken(secret: string, token: string): boolean {
		const expectedToken = CSRF.generateToken(secret);

		try {
			return crypto.timingSafeEqual(
				Buffer.from(token),
				Buffer.from(expectedToken),
			);
		} catch {
			return false;
		}
	}
}
