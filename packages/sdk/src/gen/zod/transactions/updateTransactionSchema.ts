import { z } from 'zod';
import { transactionEntitySchema } from '../transactionEntitySchema';
import { updateTransactionDtoSchema } from '../updateTransactionDtoSchema';

export const updateTransactionPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0439 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438',
		),
});

export const updateTransaction200Schema = z.lazy(() => transactionEntitySchema);

export const updateTransactionMutationRequestSchema = z.lazy(
	() => updateTransactionDtoSchema,
);

export const updateTransactionMutationResponseSchema = z.lazy(
	() => transactionEntitySchema,
);
