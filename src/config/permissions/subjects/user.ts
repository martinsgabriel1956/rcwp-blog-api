import { z } from "zod/v4";
import { userSchema } from "@/config/permissions/models/user.js";

export const userSubject = z.tuple([
	z.union([
		z.literal("manage"),
		z.literal("read"),
		z.literal("update"),
		z.literal("delete"),
	]),
	z.union([z.literal("User"), userSchema]),
]);

export type UserSubject = z.infer<typeof userSubject>;
