import { z } from 'zod';

import { projectStageSchema } from '../models';

export const projectStageSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ProjectStage'), projectStageSchema]),
]);

export type ProjectStageSubject = z.infer<typeof projectStageSubject>;
