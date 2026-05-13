import { z } from 'zod';
import type { UpdateManyTasksDto } from '../types/UpdateManyTasksDto';
import { prioritySchema } from './prioritySchema';
import { taskStatusSchema } from './taskStatusSchema';

export const updateManyTasksDtoSchema = z.object({
	ids: z.array(
		z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
	),
	data: z.object({
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
			.optional(),
		coverId: z.union([z.coerce.string(), z.null()]).optional(),
		parentId: z.union([z.coerce.number(), z.null()]).optional(),
		status: z.lazy(() => taskStatusSchema).optional(),
		priority: z.lazy(() => prioritySchema).optional(),
		description: z.union([z.coerce.string(), z.null()]).optional(),
		rejectReason: z.coerce
			.string()
			.describe(
				'\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043F\u0440\u0438\u0447\u0438\u043D\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u0438\u0437 \u0441\u043E\u0431\u044B\u0442\u0438\u0439, \u0433\u0434\u0435 \u043F\u0440\u043E\u0438\u0437\u043E\u0448\u0435\u043B \u043E\u0442\u043A\u0430\u0442 \u0441\u0442\u0430\u0442\u0443\u0441\u0430',
			)
			.optional(),
		dueDate: z
			.union([
				z.union([
					z.coerce.date(),
					z.coerce.date(),
					z.coerce.date(),
					z.coerce.number(),
				]),
				z.null(),
			])
			.optional(),
		isArchived: z.boolean().optional(),
	}),
}) as z.ZodType<UpdateManyTasksDto>;
