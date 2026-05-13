import { z } from 'zod';

export const supplyOrderSchema = z.object({
	__typename: z.literal('SupplyOrder').default('SupplyOrder'),
	id: z.number().int().positive(),
});

export type SupplyOrder = z.infer<typeof supplyOrderSchema>;
