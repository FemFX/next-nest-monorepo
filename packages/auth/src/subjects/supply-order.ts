import { z } from 'zod';

import { supplyOrderSchema } from '../models';

export const supplyOrderSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('SupplyOrder'), supplyOrderSchema]),
]);

export type SupplyOrderSubject = z.infer<typeof supplyOrderSubject>;
