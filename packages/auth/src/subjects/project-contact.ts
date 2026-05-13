import { z } from 'zod';

import { projectContactSchema } from '../models';

export const projectContactSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ProjectContact'), projectContactSchema]),
]);

export type ProjectContactSubject = z.infer<typeof projectContactSubject>;
