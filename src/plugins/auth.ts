import type { FastifyInstance } from "fastify";
import { fastifyPlugin } from "fastify-plugin";
import jwt from "jsonwebtoken";
import { prisma } from "@/config/db.js";
import { defineAbilityFor } from "@/config/permissions/define-ability-for.js";
import { userSchema } from "@/config/permissions/models/user.js";
import { CSRF } from "@/utils/csrf.js";
import { errorHandler } from "@/utils/error-handler.js";
import { ForbiddenError, UnauthorizedError } from "@/utils/errors.js";

export const auth = fastifyPlugin(async (app: FastifyInstance) => {
	const { TokenExpiredError } = jwt;

	app.addHook("preHandler", async (request, reply) => {
    request.getCurrentUserId = async () => {
			try {
				const token = request.cookies.access_token!;
				const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
					id: string;
				};
				return decoded.id;
			} catch (error: any) {
				const expiredAt = error.expiredAt;
				const message = error.message;
				throw new TokenExpiredError(message, expiredAt);
			}
		};

		request.getUserPermissions = async () => {
			try {
				const userId = await request.getCurrentUserId();

				const user = await prisma.user.findUnique({
					where: { id: userId },
					select: {
						id: true,
						role: true,
						csrfSecret: true,
						emailVerified: true,
						isActive: true,
					},
				});

				if (!user || !user.csrfSecret) {
					throw new UnauthorizedError("Usuário não encontrado.");
				}

				if (!user.emailVerified) {
					throw new UnauthorizedError("Email não verificado");
				}

				if (!user.isActive) {
					throw new UnauthorizedError("Erro na autenticação");
				}

				const { success, data } = userSchema.safeParse(user);

				if (!success) throw new UnauthorizedError("Usuário Invalido");

				request.user = data;

				const csrfHeader = request.headers["x-csrf-token"];

				if (!csrfHeader) {
					throw new UnauthorizedError("Erro na autenticação");
				}

				if (!CSRF.verifyToken(user.csrfSecret, csrfHeader.toString())) {
          throw new UnauthorizedError("Erro na autenticação");
      }

				return defineAbilityFor(data);
			} catch (error: any) {
				errorHandler(error, request, reply);
				throw error;
			}
		};

		const permissions = request.routeOptions?.config?.permissions;

		const ability = await request.getUserPermissions();

		if (permissions) {
			const { action, subject } = permissions;

			if (!ability.can(action, subject)) {
				throw new ForbiddenError(
					"Usuário não tem permissão para esse recurso.",
				);
			}
		}
	});
});
