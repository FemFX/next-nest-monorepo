import { z } from 'zod';
import type { GetPnLReportResponse } from '../types/GetPnLReportResponse';
import { pnLReportItemSchema } from './pnLReportItemSchema';

export const getPnLReportResponseSchema = z.array(
	z.object({
		title: z.coerce.string(),
		icon: z.coerce.string().optional(),
		isTotal: z.boolean().optional(),
		isBold: z.boolean().optional(),
		isPercentage: z.boolean().optional(),
		months: z.object({}),
		total: z.coerce.number().optional(),
		subRows: z.array(z.lazy(() => pnLReportItemSchema)).optional(),
	}),
) as z.ZodType<GetPnLReportResponse>;
