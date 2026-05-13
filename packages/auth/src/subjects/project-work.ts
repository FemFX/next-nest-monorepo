import { z } from 'zod';

import { projectWorkSchema } from '../models';

export const projectWorkSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ProjectWork'), projectWorkSchema]),
]);

export type ProjectWorkSubject = z.infer<typeof projectWorkSubject>;
