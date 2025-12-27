import type { AppAbility } from "@/config/permissions/abilities-types";
import "fastify";

declare module "fastify" {
	interface FastifyRequest {
		getUserPermissions(): Promise<AppAbility>;
		getCurrentUserId(): Promise<string>;
		cleanupTempFiles(): Promise<void>;
	}

	interface FastifyContextConfig {
		permissions?: {
			action: Action;
			subject: Subject;
		};
	}
}
