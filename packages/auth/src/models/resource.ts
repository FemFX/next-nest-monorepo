import { z } from 'zod';

export const resourceSchema = z.object({
	__typename: z.literal('Resource').default('Resource'),
	id: z.number().int().positive(),
});

export type Resource = z.infer<typeof resourceSchema>;
