import type { FastifyDynamicSwaggerOptions } from "@fastify/swagger";
import type { FastifySwaggerUiOptions } from "@fastify/swagger-ui";
import type { FastifyRegisterOptions } from "fastify";
import { jsonSchemaTransform } from "fastify-type-provider-zod";

export const swaggerConfig: FastifyRegisterOptions<FastifyDynamicSwaggerOptions> =
	{
		openapi: {
			info: {
				title: "API: RCWP BLOG",
				version: "1.0.0",
			},
			components: {
				securitySchemes: {
					bearerAuth: {
						type: "http",
						scheme: "bearer",
						bearerFormat: "JWT",
					},
					cookieAuth: {
						type: "apiKey",
						in: "cookie",
						name: "access_token",
						description: "Cookie de autenticação da sessão",
					},
				},
			},
		},
		transform: jsonSchemaTransform,
	};

export const swaggerUIConfig: FastifyRegisterOptions<FastifySwaggerUiOptions> =
	{
		routePrefix: "/v1/docs",
	};
