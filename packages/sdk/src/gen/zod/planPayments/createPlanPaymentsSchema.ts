import { z } from 'zod';
import { createPlanPaymentsDtoSchema } from '../createPlanPaymentsDtoSchema';
import { planPaymentEntitySchema } from '../planPaymentEntitySchema';

export const createPlanPayments201Schema = z.array(
	z.lazy(() => planPaymentEntitySchema),
);

export const createPlanPaymentsMutationRequestSchema = z.lazy(
	() => createPlanPaymentsDtoSchema,
);

export const createPlanPaymentsMutationResponseSchema = z.array(
	z.lazy(() => planPaymentEntitySchema),
);
