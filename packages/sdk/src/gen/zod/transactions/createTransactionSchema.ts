import { z } from 'zod';
import { createTransactionDtoSchema } from '../createTransactionDtoSchema';
import { transactionEntitySchema } from '../transactionEntitySchema';

export const createTransaction201Schema = z.lazy(() => transactionEntitySchema);

export const createTransactionMutationRequestSchema = z.lazy(
	() => createTransactionDtoSchema,
);

export const createTransactionMutationResponseSchema = z.lazy(
	() => transactionEntitySchema,
);
