import { z } from 'zod';

import { fileSchema } from '../models';

export const fileSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('File'), fileSchema]),
]);

export type FileSubject = z.infer<typeof fileSubject>;
