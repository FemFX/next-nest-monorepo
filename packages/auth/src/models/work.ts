import { z } from 'zod';

export const workSchema = z.object({
	__typename: z.literal('Work').default('Work'),
	id: z.number().int().positive(),
});

export type Work = z.infer<typeof workSchema>;
