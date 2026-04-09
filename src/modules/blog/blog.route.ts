import type { FastifyPluginAsync } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { auth } from "@/plugins/auth.js";
// import { cleanupTempFilesHook } from "@/hooks/cleanup-temp-files";
// import { singleFileValidatorHook } from "@/hooks/single-file-validation";
// import { auth } from "@/plugins/auth";
import {
	forbiddenResponseSchema,
	unauthorizedResponseSchema,
} from "@/utils/http-schemas.js";
// import { postDataSchema, updatePostDataSchema } from "./blog.schema.js";
import { makeCreatePostController } from "./factory/create-post.factory.js";
// import { deletePostResponseSchema } from "./response.schema.js";

export const blogAuthRoutes: FastifyPluginAsync = async (app) => {
	app.register(auth);

	app.withTypeProvider<ZodTypeProvider>().route({
		method: "POST",
		url: "/create-post",
		config: {
			permissions: {
				action: "create",
				subject: "Post",
			},
		},
		schema: {
			tags: ["Blog"],
			summary: "Cria um novo post",
			// body: postDataSchema,
			consumes: ["multipart/form-data"],
			security: [
				{
					cookieAuth: [],
				},
			],
			response: {
				401: unauthorizedResponseSchema,
				403: forbiddenResponseSchema,
			},
		},
		handler: makeCreatePostController().handle.bind(makeCreatePostController()),
		// preValidation: singleFileValidatorHook(postDataSchema),
		// onResponse: cleanupTempFilesHook,
	});

	// app.withTypeProvider<ZodTypeProvider>().route({
	// 	method: "PATCH",
	// 	url: "/:id",
	// 	config: {
	// 		permissions: {
	// 			action: "update",
	// 			subject: "Post",
	// 		},
	// 	},
	// 	schema: {
	// 		tags: ["Blog"],
	// 		summary: "Atualizar um post",
	// 		body: updatePostDataSchema,
	// 		consumes: ["multipart/form-data"],
	// 		security: [
	// 			{
	// 				cookieAuth: [],
	// 			},
	// 		],
	// 		response: {
	// 			401: unauthorizedResponseSchema,
	// 			403: forbiddenResponseSchema,
	// 		},
	// 	},
	// 	handler: postController.update.bind(postController),
	// 	preValidation: singleFileValidatorHook(updatePostDataSchema),
	// 	onResponse: cleanupTempFilesHook,
	// });

	// app.withTypeProvider<ZodTypeProvider>().route({
	//   method: "DELETE",
	//   url: "/:id",
	//   config: {
	//     permissions: {
	//       action: "delete",
	//       subject: "Post",
	//     },
	//   },
	//   schema: {
	//     tags: ["Blog"],
	//     summary: "Apagar um post",
	//     security: [
	//       {
	//         cookieAuth: [],
	//       },
	//     ],
	//     response: {
	//       204: deletePostResponseSchema,
	//       401: unauthorizedResponseSchema,
	//       403: forbiddenResponseSchema,
	//     },
	//   },
	//   handler: postController.delete.bind(postController),
	// });
};

export const blogRoutes: FastifyPluginAsync = async (app) => {
	app.withTypeProvider<ZodTypeProvider>().route({
		method: "GET",
		url: "",
		schema: {
			tags: ["Blog"],
			summary: "Listar todos os posts",
			security: [
				{
					cookieAuth: [],
				},
			],
			response: {
				/* 200: listAllPostsSchema, */
				401: unauthorizedResponseSchema,
				403: forbiddenResponseSchema,
			},
		},
		handler: postController.listAll.bind(postController),
	});

	app.withTypeProvider<ZodTypeProvider>().route({
		method: "GET",
		url: "/:slug",
		schema: {
			tags: ["Blog"],
			summary: "Listar um post",
			security: [
				{
					cookieAuth: [],
				},
			],
			response: {
				401: unauthorizedResponseSchema,
				403: forbiddenResponseSchema,
			},
		},
		handler: postController.listOne.bind(postController),
	});
};
