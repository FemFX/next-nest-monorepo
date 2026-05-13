import { z } from 'zod';

export const supplyRequestSchema = z.object({
	__typename: z.literal('SupplyRequest').default('SupplyRequest'),
	id: z.number().int().positive(),
});

export type SupplyRequest = z.infer<typeof supplyRequestSchema>;
