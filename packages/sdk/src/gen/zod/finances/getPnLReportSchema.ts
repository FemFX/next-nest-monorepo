import { z } from 'zod';
import { getPnLReportResponseSchema } from '../getPnLReportResponseSchema';

export const getPnLReportQueryParamsSchema = z
	.object({ year: z.coerce.number().optional() })
	.optional();

export const getPnLReport200Schema = z.lazy(() => getPnLReportResponseSchema);

export const getPnLReportQueryResponseSchema = z.lazy(
	() => getPnLReportResponseSchema,
);
