import { z } from 'zod';

import { commentSchema } from '../models';

export const commentSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('Comment'), commentSchema]),
]);

export type commentSubject = z.infer<typeof commentSubject>;
