import fastifyCookie from "@fastify/cookie";
import { fastifyCors } from "@fastify/cors";
import fastifyHelmet from "@fastify/helmet";
import fastifyJWT from "@fastify/jwt";
import fastifyMultipart from "@fastify/multipart";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import Fastify from "fastify";
import { serializerCompiler } from "fastify-type-provider-zod";
import {
	corsConfig,
	helmetConfig,
	jwtConfig,
	multipartConfig,
	swaggerConfig,
	swaggerUIConfig,
} from "@/config/index.js";

import { privateRoutes, publicRoutes } from "@/routes.js";
import { customValidatorCompiler } from "./utils/get-error-messages.js";

export function buildServer() {
	const app = Fastify();

	app.register(fastifyMultipart, multipartConfig);
	app.setValidatorCompiler(customValidatorCompiler);
	app.setSerializerCompiler(serializerCompiler);
	app.register(fastifyCors, corsConfig);
	app.register(fastifyHelmet, helmetConfig);
	app.register(fastifyCookie);
	app.register(fastifyJWT, jwtConfig);
	app.register(fastifySwagger, swaggerConfig);
	app.register(fastifySwaggerUi, swaggerUIConfig);
	app.register(privateRoutes, { prefix: "/v1/api" });
	app.register(publicRoutes, { prefix: "/v1/api" });

	app.get("/health", (_, reply) => {
		reply.status(200).send({
			status: "OK",
			message: "API is running",
		});
	});

	return app;
}
