import { z } from 'zod';

import { workSchema } from '../models';

export const workSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('Work'), workSchema]),
]);

export type WorkSubject = z.infer<typeof workSubject>;
