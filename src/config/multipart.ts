import type { FastifyMultipartOptions } from "@fastify/multipart";
import type { FastifyRegisterOptions } from "fastify";

export const multipartConfig: FastifyRegisterOptions<FastifyMultipartOptions> =
	{
		attachFieldsToBody: false,
		limits: {
			fileSize: 1024 * 1024 * 10, // 10MB
		},
	};
