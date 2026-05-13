import { z } from 'zod';
import { optionsItemEntitySchema } from '../optionsItemEntitySchema';
import { transactionTypeSchema } from '../transactionTypeSchema';

export const getTransactionsOptionsQueryParamsSchema = z
	.object({
		type: z.lazy(() => transactionTypeSchema).optional(),
		undistributed: z
			.boolean()
			.describe(
				'\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 \u0441 \u043D\u0435\u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u043C\u0438 \u0441\u0443\u043C\u043C\u0430\u043C\u0438?',
			)
			.optional(),
	})
	.optional();

export const getTransactionsOptions200Schema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);

export const getTransactionsOptionsQueryResponseSchema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);
