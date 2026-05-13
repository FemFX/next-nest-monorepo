import { z } from 'zod';

export const counterpartySchema = z.object({
	__typename: z.literal('Counterparty').default('Counterparty'),
	id: z.number().int().positive(),
});

export type Counterparty = z.infer<typeof counterpartySchema>;
