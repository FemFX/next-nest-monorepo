import { z } from 'zod';

export const projectWorkSchema = z.object({
	__typename: z.literal('ProjectWork').default('ProjectWork'),
	id: z.number().int().positive(),
});

export type ProjectWork = z.infer<typeof projectWorkSchema>;
