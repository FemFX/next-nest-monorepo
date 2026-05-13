import { z } from 'zod';
import { getFinancialAccountsOptionsResponseSchema } from '../getFinancialAccountsOptionsResponseSchema';

export const getFinancialAccountsOptionsQueryParamsSchema = z
	.object({ types: z.array(z.coerce.string()).optional() })
	.optional();

export const getFinancialAccountsOptions200Schema = z.lazy(
	() => getFinancialAccountsOptionsResponseSchema,
);

export const getFinancialAccountsOptionsQueryResponseSchema = z.lazy(
	() => getFinancialAccountsOptionsResponseSchema,
);
