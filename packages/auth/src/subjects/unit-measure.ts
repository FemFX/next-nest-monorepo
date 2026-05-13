import { z } from 'zod';

import { unitMeasureSchema } from '../models';

export const unitMeasureSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('UnitMeasure'), unitMeasureSchema]),
]);

export type UnitMeasureSubject = z.infer<typeof unitMeasureSubject>;
