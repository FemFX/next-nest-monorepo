import { z } from 'zod';
import type { HandleProjectSpecificationLinesDto } from '../types/HandleProjectSpecificationLinesDto';

export const handleProjectSpecificationLinesDtoSchema = z.object({
	dataToCreate: z.array(
		z.object({ value: z.coerce.string(), order: z.coerce.number().optional() }),
	),
	dataToUpdate: z.array(
		z.object({
			id: z.coerce
				.number()
				.min(1)
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
				),
			value: z.coerce.string(),
		}),
	),
	dataToDelete: z.array(
		z.object({
			id: z.coerce
				.number()
				.min(1)
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
				),
			value: z.coerce.string().optional(),
		}),
	),
}) as z.ZodType<HandleProjectSpecificationLinesDto>;
