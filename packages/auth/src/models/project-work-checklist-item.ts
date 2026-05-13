import { z } from 'zod';

export const projectWorkChecklistItemSchema = z.object({
	__typename: z
		.literal('ProjectWorkChecklistItem')
		.default('ProjectWorkChecklistItem'),
	id: z.number().int().positive(),
});

export type ProjectWorkChecklistItem = z.infer<
	typeof projectWorkChecklistItemSchema
>;
