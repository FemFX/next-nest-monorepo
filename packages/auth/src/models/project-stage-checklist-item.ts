import { z } from 'zod';

export const projectStageChecklistItemSchema = z.object({
	__typename: z
		.literal('ProjectStageChecklistItem')
		.default('ProjectStageChecklistItem'),
	id: z.number().int().positive(),
});

export type ProjectStageChecklistItem = z.infer<
	typeof projectStageChecklistItemSchema
>;
