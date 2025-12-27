import type { FastifyHelmetOptions } from "@fastify/helmet";
import type { FastifyRegisterOptions } from "fastify";

const isProduction = process.env.NODE_ENV === "production";

export const helmetConfig: FastifyRegisterOptions<FastifyHelmetOptions> = {
	frameguard: {
		action: "deny",
	},
	hsts: isProduction
		? { maxAge: 31536000, includeSubDomains: true, preload: true }
		: false,
	xssFilter: true,
	noSniff: true,
	ieNoOpen: true,
};
