import { z } from 'zod';
import type { GetCashFlowReportResponse } from '../types/GetCashFlowReportResponse';
import { cashFlowReportItemSchema } from './cashFlowReportItemSchema';

export const getCashFlowReportResponseSchema = z.array(
	z.object({
		title: z.coerce.string(),
		isTotal: z.boolean().optional(),
		isTransfer: z.boolean().optional(),
		isBold: z.boolean().optional(),
		icon: z.enum(['TrendingUp', 'TrendingDown', 'ArrowLeftRight']).optional(),
		isPercentage: z.boolean().optional(),
		months: z.object({}).optional(),
		total: z.coerce.number().optional(),
		subRows: z.array(z.lazy(() => cashFlowReportItemSchema)).optional(),
	}),
) as z.ZodType<GetCashFlowReportResponse>;
