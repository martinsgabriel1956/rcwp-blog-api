import type { FastifyJWTOptions } from "@fastify/jwt";
import type { FastifyRegisterOptions } from "fastify";
import { env } from "./env.js";

export const jwtConfig: FastifyRegisterOptions<FastifyJWTOptions> = {
	secret: env.JWT_SECRET,
};
