import { z } from 'zod';

import { stageSchema } from '../models';

export const stageSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('Stage'), stageSchema]),
]);

export type StageSubject = z.infer<typeof stageSubject>;
