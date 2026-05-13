import { z } from 'zod';
import type { CreateTaskDto } from '../types/CreateTaskDto';
import { prioritySchema } from './prioritySchema';
import { taskStatusSchema } from './taskStatusSchema';
import { taskableEntitySchema } from './taskableEntitySchema';

export const createTaskDtoSchema = z.object({
	coverId: z.union([z.coerce.string(), z.null()]).optional(),
	parentId: z.union([z.coerce.number(), z.null()]).optional(),
	status: z.lazy(() => taskStatusSchema).optional(),
	priority: z.lazy(() => prioritySchema).optional(),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	assigneeId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		)
		.optional(),
	coAssigneeIds: z
		.array(
			z.coerce
				.number()
				.min(1)
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
				),
		)
		.optional(),
	observerIds: z
		.array(
			z.coerce
				.number()
				.min(1)
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
				),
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
	entities: z
		.array(
			z.object({
				entityType: z.lazy(() => taskableEntitySchema),
				entityId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					),
				order: z.coerce
					.number()
					.describe(
						'\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430',
					)
					.optional(),
			}),
		)
		.optional(),
	attachments: z
		.array(
			z.object({
				title: z.coerce
					.string()
					.min(1)
					.max(255)
					.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
				objectId: z.coerce
					.string()
					.describe(
						'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435',
					),
			}),
		)
		.optional(),
	checklists: z
		.array(
			z.object({
				title: z.coerce
					.string()
					.min(1)
					.max(255)
					.describe(
						'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u043A\u0430',
					),
				items: z
					.array(
						z.object({
							title: z.coerce
								.string()
								.min(1)
								.max(255)
								.describe(
									'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0443\u043D\u043A\u0442\u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u043A\u0430',
								),
							isChecked: z
								.boolean()
								.describe(
									'\u0421\u0442\u0430\u0442\u0443\u0441 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u043F\u0443\u043D\u043A\u0442\u0430',
								)
								.optional(),
						}),
					)
					.min(1)
					.describe(
						'\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0443\u043D\u043A\u0442\u043E\u0432 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u043A\u0430',
					)
					.optional(),
			}),
		)
		.optional(),
	order: z.coerce
		.number()
		.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430')
		.optional(),
}) as z.ZodType<CreateTaskDto>;
