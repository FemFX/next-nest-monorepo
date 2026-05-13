import { z } from 'zod';
import { createPaymentStagesDtoSchema } from '../createPaymentStagesDtoSchema';
import { paymentStageEntitySchema } from '../paymentStageEntitySchema';

export const createPaymentStages201Schema = z.array(
	z.lazy(() => paymentStageEntitySchema),
);

export const createPaymentStagesMutationRequestSchema = z.lazy(
	() => createPaymentStagesDtoSchema,
);

export const createPaymentStagesMutationResponseSchema = z.array(
	z.lazy(() => paymentStageEntitySchema),
);
