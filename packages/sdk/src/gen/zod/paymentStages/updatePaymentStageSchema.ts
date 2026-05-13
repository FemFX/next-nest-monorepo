import { z } from 'zod';
import { paymentStageEntitySchema } from '../paymentStageEntitySchema';
import { updatePaymentStageDtoSchema } from '../updatePaymentStageDtoSchema';

export const updatePaymentStagePathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043B\u0430\u043D\u043E\u0432\u043E\u0433\u043E \u043F\u043B\u0430\u0442\u0435\u0436\u0430',
		),
});

export const updatePaymentStage200Schema = z.lazy(
	() => paymentStageEntitySchema,
);

export const updatePaymentStageMutationRequestSchema = z.lazy(
	() => updatePaymentStageDtoSchema,
);

export const updatePaymentStageMutationResponseSchema = z.lazy(
	() => paymentStageEntitySchema,
);
