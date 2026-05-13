import { z } from 'zod';
import { planPaymentTypeSchema } from '../planPaymentTypeSchema';

export const getPlanPaymentsOptionsQueryParamsSchema = z
	.object({ type: z.lazy(() => planPaymentTypeSchema).optional() })
	.optional();

export const getPlanPaymentsOptions200Schema = z.unknown();

export const getPlanPaymentsOptionsQueryResponseSchema = z.unknown();
