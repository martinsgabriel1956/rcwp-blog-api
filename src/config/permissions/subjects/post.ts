import { z } from "zod/v4";
import { postSchema } from "../models/post.js";

export const postSubject = z.tuple([
	z.union([
		z.literal("manage"),
		z.literal("read"),
		z.literal("create"),
		z.literal("update"),
		z.literal("delete"),
	]),
	z.union([z.literal("Post"), postSchema]),
]);
export type postSubject = z.infer<typeof postSubject>;
