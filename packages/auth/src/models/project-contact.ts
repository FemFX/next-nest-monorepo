import { z } from 'zod';

export const projectContactSchema = z.object({
	__typename: z.literal('ProjectContact').default('ProjectContact'),
	id: z.number().int().positive(),
});

export type ProjectContact = z.infer<typeof projectContactSchema>;
