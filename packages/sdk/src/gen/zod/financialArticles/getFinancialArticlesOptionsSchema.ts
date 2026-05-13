import { z } from 'zod';
import { optionsItemEntitySchema } from '../optionsItemEntitySchema';
import { transactionTypeSchema } from '../transactionTypeSchema';

export const getFinancialArticlesOptionsQueryParamsSchema = z
	.object({ type: z.lazy(() => transactionTypeSchema).optional() })
	.optional();

export const getFinancialArticlesOptions200Schema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);

export const getFinancialArticlesOptionsQueryResponseSchema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);
