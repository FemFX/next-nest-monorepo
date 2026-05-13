import { z } from 'zod';

export const financialAccountSchema = z.object({
	__typename: z.literal('FinancialAccount').default('FinancialAccount'),
	id: z.number().int().positive(),
});

export type FinancialAccount = z.infer<typeof financialAccountSchema>;
