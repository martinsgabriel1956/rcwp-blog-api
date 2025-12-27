import { z } from "zod/v4";

export const postSchema = z.object({
	__typename: z.literal("Post").default("Post"),
	id: z.string(),
	userId: z.string(),
});

export type Post = z.infer<typeof postSchema>;
