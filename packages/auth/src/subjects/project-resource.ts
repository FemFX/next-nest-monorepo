import { z } from 'zod';

import { projectResourceSchema } from '../models';

export const projectResourceSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ProjectResource'), projectResourceSchema]),
]);

export type ProjectResourceSubject = z.infer<typeof projectResourceSubject>;
