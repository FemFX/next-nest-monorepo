import { z } from 'zod';
import { paymentStageEntitySchema } from '../paymentStageEntitySchema';

export const getPaymentStagesQueryParamsSchema = z
	.object({
		architecturalProjectId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			)
			.optional(),
		projectId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			)
			.optional(),
	})
	.optional();

export const getPaymentStages200Schema = z.array(
	z.lazy(() => paymentStageEntitySchema),
);

export const getPaymentStagesQueryResponseSchema = z.array(
	z.lazy(() => paymentStageEntitySchema),
);
