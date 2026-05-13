import { z } from 'zod';
import { planPaymentEntitySchema } from '../planPaymentEntitySchema';
import { splitPlanPaymentDtoSchema } from '../splitPlanPaymentDtoSchema';

export const splitPlanPaymentPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043B\u0430\u043D\u043E\u0432\u043E\u0433\u043E \u043F\u043B\u0430\u0442\u0435\u0436\u0430',
		),
});

export const splitPlanPayment201Schema = z.array(
	z.lazy(() => planPaymentEntitySchema),
);

export const splitPlanPaymentMutationRequestSchema = z.lazy(
	() => splitPlanPaymentDtoSchema,
);

export const splitPlanPaymentMutationResponseSchema = z.array(
	z.lazy(() => planPaymentEntitySchema),
);
