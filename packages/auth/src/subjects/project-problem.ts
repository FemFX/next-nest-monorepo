import { z } from 'zod';

import { projectProblemSchema } from '../models';

export const projectProblemSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ProjectProblem'), projectProblemSchema]),
]);

export type ProjectProblemSubject = z.infer<typeof projectProblemSubject>;
