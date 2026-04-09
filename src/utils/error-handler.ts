import type { FastifyInstance } from "fastify";
import { Prisma } from "generated/prisma/client.js";
import {
	BadRequestError,
	ConflictError,
	ForbiddenError,
	InternalServerError,
	NotFoundError,
	TooManyRequestsError,
	UnauthorizedError,
} from "./errors.js";

type FastifyErrorHandler = FastifyInstance["errorHandler"];

export const errorHandler: FastifyErrorHandler = (error, request, reply) => {
	if (error instanceof BadRequestError) {
		return reply.status(400).send({
			message: error.message,
		});
	}

	if (error instanceof UnauthorizedError) {
		return reply.status(401).send({
			message: error.message,
		});
	}

	if (error instanceof ForbiddenError) {
		return reply.status(403).send({
			message: error.message,
		});
	}

	if (error instanceof NotFoundError) {
		return reply.status(404).send({
			message: error.message,
		});
	}

	if (error instanceof ConflictError) {
		return reply.status(409).send({
			message: error.message,
		});
	}
	
	if (error instanceof InternalServerError) {
		return reply.status(500).send({
			message: error.message,
		});
	}

	if (error instanceof Error && error.name === "TokenExpiredError") {
		return reply.status(401).send({
			message: "Token expirado",
		});
	}

	if (error instanceof TooManyRequestsError) {
		return reply.status(429).send({
			message: error.message,
		});
	}

	if (error instanceof Prisma.PrismaClientKnownRequestError) {
		if (error.code === "P2002") {
			//@ts-expect-error
			const target = error.meta?.target?.join(", ") ?? "registro";

			return reply.status(409).send({
				message: `Já existe um ${target} com esse valor`,
			});
		}
	}
};
