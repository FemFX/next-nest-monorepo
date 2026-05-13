import { z } from 'zod';
import type { CashFlowReportItem } from '../types/CashFlowReportItem';

export const cashFlowReportItemSchema = z.object({
	title: z.coerce.string(),
	isTotal: z.boolean().optional(),
	isTransfer: z.boolean().optional(),
	isBold: z.boolean().optional(),
	icon: z.enum(['TrendingUp', 'TrendingDown', 'ArrowLeftRight']).optional(),
	isPercentage: z.boolean().optional(),
	months: z.object({}).optional(),
	total: z.coerce.number().optional(),
	subRows: z.array(z.lazy(() => cashFlowReportItemSchema)).optional(),
}) as z.ZodType<CashFlowReportItem>;
