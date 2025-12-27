import type { PermissionsByRole } from "@/config/permissions/abilities-types.js";
import type { Role } from "./roles.js";

export const permissions: Record<Role, PermissionsByRole> = {
	OWNER(_user, { can }) {
		can("manage", "all");
	},
	CLIENT(_user, { can }) {
		can(["read"], "Post");
	},
};
