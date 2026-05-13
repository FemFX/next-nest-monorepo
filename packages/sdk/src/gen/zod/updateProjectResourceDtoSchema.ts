import { z } from 'zod';
import type { UpdateProjectResourceDto } from '../types/UpdateProjectResourceDto';

export const updateProjectResourceDtoSchema = z.object({
	comment: z.union([z.coerce.string(), z.null()]).optional(),
	volume: z.coerce.number().optional(),
	unitPrice: z.coerce.number().optional(),
	unitMeasureId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		)
		.optional(),
	supplierId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		)
		.optional(),
	isCanceled: z.boolean().default(false).optional(),
	actualPrice: z.coerce.number().optional(),
	orderedVolume: z.coerce
		.number()
		.describe(
			'\u0417\u0430\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0439 \u043E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
		)
		.optional(),
}) as z.ZodType<UpdateProjectResourceDto>;
