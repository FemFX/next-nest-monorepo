import { z } from 'zod';
import { getCashFlowReportResponseSchema } from '../getCashFlowReportResponseSchema';

export const getCashFlowReportQueryParamsSchema = z
	.object({ year: z.coerce.number().optional() })
	.optional();

export const getCashFlowReport200Schema = z.lazy(
	() => getCashFlowReportResponseSchema,
);

export const getCashFlowReportQueryResponseSchema = z.lazy(
	() => getCashFlowReportResponseSchema,
);
