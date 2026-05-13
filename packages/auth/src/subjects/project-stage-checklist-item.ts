import { z } from 'zod';

import { projectStageChecklistItemSchema } from '../models';

export const projectStageChecklistItemSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([
		z.literal('ProjectStageChecklistItem'),
		projectStageChecklistItemSchema,
	]),
]);

export type ProjectStageChecklistItemSubject = z.infer<
	typeof projectStageChecklistItemSubject
>;
