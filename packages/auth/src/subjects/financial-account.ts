import { z } from 'zod';

import { financialAccountSchema } from '../models';

export const financialAccountSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('FinancialAccount'), financialAccountSchema]),
]);

export type FinancialAccountSubject = z.infer<typeof financialAccountSubject>;
