import { z } from 'zod';

import { supplyRequestSchema } from '../models';

export const supplyRequestSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('SupplyRequest'), supplyRequestSchema]),
]);

export type SupplyRequestSubject = z.infer<typeof supplyRequestSubject>;
