import { z } from 'zod';
import { cashFlowEntitySchema } from '../cashFlowEntitySchema';

export const getCashFlowsQueryParamsSchema = z
	.object({
		projectStageId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043B\u0430\u043D\u043E\u0432\u043E\u0433\u043E \u043F\u043B\u0430\u0442\u0435\u0436\u0430',
			)
			.optional(),
		planPaymentId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043B\u0430\u043D\u043E\u0432\u043E\u0433\u043E \u043F\u043B\u0430\u0442\u0435\u0436\u0430',
			)
			.optional(),
		transactionId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
			)
			.optional(),
		articleId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0439 \u0441\u0442\u0430\u0442\u044C\u0438',
			)
			.optional(),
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

export const getCashFlows200Schema = z.array(
	z.lazy(() => cashFlowEntitySchema),
);

export const getCashFlowsQueryResponseSchema = z.array(
	z.lazy(() => cashFlowEntitySchema),
);
