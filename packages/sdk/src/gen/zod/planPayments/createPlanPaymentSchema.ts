import { z } from 'zod';
import { createPlanPaymentDtoSchema } from '../createPlanPaymentDtoSchema';
import { planPaymentEntitySchema } from '../planPaymentEntitySchema';

export const createPlanPayment201Schema = z.lazy(() => planPaymentEntitySchema);

export const createPlanPaymentMutationRequestSchema = z.lazy(
	() => createPlanPaymentDtoSchema,
);

export const createPlanPaymentMutationResponseSchema = z.lazy(
	() => planPaymentEntitySchema,
);
