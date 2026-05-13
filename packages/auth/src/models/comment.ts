import { z } from 'zod';

export const commentSchema = z.object({
	__typename: z.literal('Comment').default('Comment'),
	id: z.number().int().positive(),
	userId: z.number().int().positive().nullable(),
});

export type Comment = z.infer<typeof commentSchema>;
