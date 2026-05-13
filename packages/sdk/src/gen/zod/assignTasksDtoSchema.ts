import { z } from 'zod';
import type { AssignTasksDto } from '../types/AssignTasksDto';
import { taskableEntitySchema } from './taskableEntitySchema';

export const assignTasksDtoSchema = z.object({
	entityType: z.lazy(() => taskableEntitySchema),
	entityId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
	ids: z
		.array(
			z.coerce
				.number()
				.min(1)
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438',
				),
		)
		.describe(
			'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u044B \u0437\u0430\u0434\u0430\u0447',
		),
}) as z.ZodType<AssignTasksDto>;
