import { z } from 'zod';
import { cashFlowEntitySchema } from '../cashFlowEntitySchema';
import { updateCashFlowDtoSchema } from '../updateCashFlowDtoSchema';

export const updateCashFlowPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u043F\u0438\u0441\u0438 \u043E \u0414\u0414\u0421',
		),
});

export const updateCashFlow200Schema = z.lazy(() => cashFlowEntitySchema);

export const updateCashFlowMutationRequestSchema = z.lazy(
	() => updateCashFlowDtoSchema,
);

export const updateCashFlowMutationResponseSchema = z.lazy(
	() => cashFlowEntitySchema,
);
