import { z } from 'zod';
import { createPaymentStageDtoSchema } from '../createPaymentStageDtoSchema';
import { paymentStageEntitySchema } from '../paymentStageEntitySchema';

export const createPaymentStage201Schema = z.lazy(
	() => paymentStageEntitySchema,
);

export const createPaymentStageMutationRequestSchema = z.lazy(
	() => createPaymentStageDtoSchema,
);

export const createPaymentStageMutationResponseSchema = z.lazy(
	() => paymentStageEntitySchema,
);
