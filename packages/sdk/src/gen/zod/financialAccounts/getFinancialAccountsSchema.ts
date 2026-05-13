import { z } from 'zod';
import { financialAccountEntitySchema } from '../financialAccountEntitySchema';
import { financialAccountTypeSchema } from '../financialAccountTypeSchema';

export const getFinancialAccountsQueryParamsSchema = z
	.object({ type: z.lazy(() => financialAccountTypeSchema).optional() })
	.optional();

export const getFinancialAccounts200Schema = z.array(
	z.lazy(() => financialAccountEntitySchema),
);

export const getFinancialAccountsQueryResponseSchema = z.array(
	z.lazy(() => financialAccountEntitySchema),
);
