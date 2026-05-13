import { z } from 'zod';
import type { IncomeOutcomeWidgetEntriesDto } from '../types/IncomeOutcomeWidgetEntriesDto';

export const incomeOutcomeWidgetEntriesDtoSchema = z.object({
	total: z.coerce.number(),
	data: z.array(
		z.object({
			date: z.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			]),
			value: z.coerce.number(),
		}),
	),
}) as z.ZodType<IncomeOutcomeWidgetEntriesDto>;
