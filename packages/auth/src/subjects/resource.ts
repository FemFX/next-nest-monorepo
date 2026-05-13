import { z } from 'zod';

import { resourceSchema } from '../models';

export const resourceSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('Resource'), resourceSchema]),
]);

export type ResourceSubject = z.infer<typeof resourceSubject>;
