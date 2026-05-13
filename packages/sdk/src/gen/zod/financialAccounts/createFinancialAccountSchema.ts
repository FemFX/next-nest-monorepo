import { z } from 'zod';
import { createFinancialAccountDtoSchema } from '../createFinancialAccountDtoSchema';
import { financialAccountEntitySchema } from '../financialAccountEntitySchema';

export const createFinancialAccount200Schema = z.lazy(
	() => financialAccountEntitySchema,
);

export const createFinancialAccountMutationRequestSchema = z.lazy(
	() => createFinancialAccountDtoSchema,
);

export const createFinancialAccountMutationResponseSchema = z.lazy(
	() => financialAccountEntitySchema,
);
