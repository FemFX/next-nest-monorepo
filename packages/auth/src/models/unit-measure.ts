import { z } from 'zod';

export const unitMeasureSchema = z.object({
	__typename: z.literal('UnitMeasure').default('UnitMeasure'),
	id: z.number().int().positive(),
});

export type UnitMeasure = z.infer<typeof unitMeasureSchema>;
