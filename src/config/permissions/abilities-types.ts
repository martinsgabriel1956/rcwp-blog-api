import {
	type AbilityBuilder,
	type CreateAbility,
	createMongoAbility,
	type MongoAbility,
} from "@casl/ability";
import { z } from "zod/v4";
import type { User } from "@/config/permissions/models/user.js";
import { postSubject } from "./subjects/post.js";
import { userSubject } from "./subjects/user.js";

const appAppAbilities = z.union([
	userSubject,
	postSubject,
	z.tuple([z.literal("manage"), z.literal("all")]),
]);

export type AppAbilities = z.infer<typeof appAppAbilities>;

export type AppAbility = MongoAbility<AppAbilities>;
export const createAppAbility = createMongoAbility as CreateAbility<AppAbility>;

export type PermissionsByRole = (
	user: User,
	builder: AbilityBuilder<AppAbility>,
) => void;

type ExtractAction<T> = T extends [infer A, any] ? A : never;
type ExtractSubject<T> = T extends [any, infer S] ? S : never;

export type Action = ExtractAction<AppAbilities>;
export type Subject = ExtractSubject<AppAbilities>;
