import { UnprocessableEntityError } from "@/utils/errors.js";
import { PrismaClient } from "../../generated/prisma/client.js";

const globalForPrisma = global as typeof globalThis & { prisma?: PrismaClient };

// @ts-expect-error - PrismaClient constructor requires options but accepts empty object at runtime
export const prisma = globalForPrisma.prisma || new PrismaClient({} as any);

if (process.env.NODE_ENV !== "production") {
	globalForPrisma.prisma = prisma;
}

export async function runDb<T>(
	operation: (client: PrismaClient) => Promise<T>,
): Promise<T> {
	try {
		return await operation(prisma);
	} catch (error) {
		console.error("Database operation failed:", error);

		throw new UnprocessableEntityError(
			`Database operation failed: ${
				error instanceof Error ? error.message : String(error)
			}`,
		);
	}
}
