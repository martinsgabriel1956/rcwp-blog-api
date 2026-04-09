import { z } from "zod/v4";

export const responseBaseSchema = z.object({
  statusCode: z.number(),
  message: z.string(),
});

export const successResponseSchema = responseBaseSchema.pick({ statusCode: true, message: true }).extend({
  statusCode: z.number().default(200),
  message: z.string().default("Sucesso").optional(),
});

export const createdResponseSchema = responseBaseSchema.pick({
  statusCode: true,
  message: true,
}).extend({
  statusCode: z.number().default(201),
  message: z.string().default("Sucesso"),
});

export const internalServerErrorSchema = responseBaseSchema.pick({
  statusCode: true,
  message: true,
}).extend({
  statusCode: z.number().default(500),
  message: z.string().default("Internal Server Error"),
}).describe("Resposta de erro interno do servidor");

export const unauthorizedResponseSchema = responseBaseSchema.pick({ statusCode: true, message: true }).extend({
  statusCode: z.number().default(401),
  message: z.string().default("Usuario não autorizado"),
}).describe("Resposta de erro de autenticação");

export const forbiddenResponseSchema = responseBaseSchema.pick({ statusCode: true, message: true }).extend({
  statusCode: z.number().default(403),
  message: z.string().default("Usuario não tem permissão para acessar este recurso"),
}).describe("Resposta de erro de permissão");

export const badRequestResponseSchema = responseBaseSchema.pick({ statusCode: true, message: true }).extend({
  statusCode: z.number().default(400),
  message: z.string().default("Requisição inválida"),
}).describe("Resposta de erro de requisição inválida");

export const notFoundResponseSchema = responseBaseSchema.pick({ statusCode: true, message: true }).extend({
  statusCode: z.number().default(404),
  message: z.string().default("Recurso não encontrado"),
}).describe("Resposta de erro de recurso não encontrado");
