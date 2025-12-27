import type { FastifyServerOptions } from "fastify";

export const fastifyConfig: FastifyServerOptions = {
	logger: {
		level: "error",
		transport: {
			target: "pino-pretty",
		},
	},
};
