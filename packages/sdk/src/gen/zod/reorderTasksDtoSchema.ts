import { z } from 'zod';
import type { ReorderTasksDto } from '../types/ReorderTasksDto';
import { taskStatusSchema } from './taskStatusSchema';
import { taskableEntitySchema } from './taskableEntitySchema';

export const reorderTasksDtoSchema = z.object({
	data: z.array(
		z.object({
			taskId: z.coerce
				.number()
				.min(1)
				.describe('Id \u0437\u0430\u0434\u0430\u0447\u0438'),
			order: z.coerce
				.number()
				.describe(
					'\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430',
				),
			status: z.lazy(() => taskStatusSchema),
		}),
	),
	entityId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		)
		.optional(),
	entityType: z.lazy(() => taskableEntitySchema).optional(),
}) as z.ZodType<ReorderTasksDto>;
