import type { FastifyCorsOptions } from "@fastify/cors";
import type { FastifyRegisterOptions } from "fastify";
import { env } from "./env.js";

export const corsConfig: FastifyRegisterOptions<FastifyCorsOptions> = {
	credentials: true,
	methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
	optionsSuccessStatus: 200,
	origin: [env.WEB_URL],
	allowedHeaders: ["Authorization", "Content-Type", "X-CSRF-Token"],
};
