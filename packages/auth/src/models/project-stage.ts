import { z } from 'zod';

export const projectStageSchema = z.object({
	__typename: z.literal('ProjectStage').default('ProjectStage'),
	id: z.number().int().positive(),
});

export type ProjectStage = z.infer<typeof projectStageSchema>;
