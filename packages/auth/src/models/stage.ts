import { z } from 'zod';

export const stageSchema = z.object({
	__typename: z.literal('Stage').default('Stage'),
	id: z.number().int().positive(),
});

export type Stage = z.infer<typeof stageSchema>;
