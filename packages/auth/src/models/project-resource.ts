import { z } from 'zod';

export const projectResourceSchema = z.object({
	__typename: z.literal('ProjectResource').default('ProjectResource'),
	id: z.number().int().positive(),
});

export type ProjectResource = z.infer<typeof projectResourceSchema>;
