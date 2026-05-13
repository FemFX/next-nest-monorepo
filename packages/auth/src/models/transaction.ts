import { z } from 'zod';

export const transactionSchema = z.object({
	__typename: z.literal('Transaction').default('Transaction'),
	id: z.number().int().positive(),
});

export type Transaction = z.infer<typeof transactionSchema>;
