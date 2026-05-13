import { z } from 'zod';
import type { PnLReportItem } from '../types/PnLReportItem';

export const pnLReportItemSchema = z.object({
	title: z.coerce.string(),
	icon: z.coerce.string().optional(),
	isTotal: z.boolean().optional(),
	isBold: z.boolean().optional(),
	isPercentage: z.boolean().optional(),
	months: z.object({}),
	total: z.coerce.number().optional(),
	subRows: z.array(z.lazy(() => pnLReportItemSchema)).optional(),
}) as z.ZodType<PnLReportItem>;
