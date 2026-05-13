import { z } from 'zod';
import type { UpdateSupplyOrderItemDto } from '../types/UpdateSupplyOrderItemDto';

export const updateSupplyOrderItemDtoSchema = z.object({
	volume: z.coerce
		.number()
		.min(0)
		.describe(
			'\u041E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
		)
		.optional(),
	comment: z.coerce.string().optional(),
}) as z.ZodType<UpdateSupplyOrderItemDto>;
