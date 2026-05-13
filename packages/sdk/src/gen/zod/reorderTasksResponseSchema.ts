import { z } from 'zod';
import type { ReorderTasksResponse } from '../types/ReorderTasksResponse';
import { prioritySchema } from './prioritySchema';
import { taskMemberRoleSchema } from './taskMemberRoleSchema';
import { taskStatusSchema } from './taskStatusSchema';
import { userEntitySchema } from './userEntitySchema';

export const reorderTasksResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		createdAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
			),
		updatedAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
			),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
		coverId: z.union([z.coerce.string(), z.null()]).optional(),
		status: z.lazy(() => taskStatusSchema),
		priority: z.lazy(() => prioritySchema),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		description: z.union([z.coerce.string(), z.null()]).optional(),
		parentId: z.union([z.coerce.number(), z.null()]).optional(),
		assignee: z
			.object({
				role: z.lazy(() => taskMemberRoleSchema),
				taskId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438',
					),
				userId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
					),
				assignedAt: z
					.union([
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.number(),
					])
					.describe(
						'\u0414\u0430\u0442\u0430 \u043F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F',
					),
				updatedAt: z
					.union([
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.number(),
					])
					.describe(
						'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
					),
			})
			.optional(),
		creator: z
			.object({
				role: z.lazy(() => taskMemberRoleSchema),
				taskId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438',
					),
				userId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
					),
				assignedAt: z
					.union([
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.number(),
					])
					.describe(
						'\u0414\u0430\u0442\u0430 \u043F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F',
					),
				updatedAt: z
					.union([
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.number(),
					])
					.describe(
						'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
					),
			})
			.optional(),
		coAssignees: z
			.array(
				z.object({
					role: z.lazy(() => taskMemberRoleSchema),
					taskId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438',
						),
					userId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
						),
					assignedAt: z
						.union([
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.number(),
						])
						.describe(
							'\u0414\u0430\u0442\u0430 \u043F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F',
						),
					updatedAt: z
						.union([
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.number(),
						])
						.describe(
							'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
						),
				}),
			)
			.describe('\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438'),
		observers: z
			.array(
				z.object({
					role: z.lazy(() => taskMemberRoleSchema),
					taskId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438',
						),
					userId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
						),
					assignedAt: z
						.union([
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.number(),
						])
						.describe(
							'\u0414\u0430\u0442\u0430 \u043F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F',
						),
					updatedAt: z
						.union([
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.number(),
						])
						.describe(
							'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
						),
				}),
			)
			.describe('\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438'),
		checklists: z.array(
			z.object({
				id: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					),
				createdAt: z.coerce
					.date()
					.describe(
						'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
					),
				updatedAt: z.coerce
					.date()
					.describe(
						'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
					),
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
							id: z.coerce
								.number()
								.min(1)
								.describe(
									'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
								),
							createdAt: z.coerce
								.date()
								.describe(
									'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
								),
							updatedAt: z.coerce
								.date()
								.describe(
									'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
								),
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
								),
							checklistId: z.coerce
								.number()
								.min(1)
								.describe(
									'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u043A\u0430, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u043C\u0443 \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u0438\u0442 \u043F\u0443\u043D\u043A\u0442',
								),
						}),
					)
					.describe(
						'\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0443\u043D\u043A\u0442\u043E\u0432 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u043A\u0430',
					),
				taskId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A',
					),
			}),
		),
		labels: z.array(
			z.object({
				id: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					),
				createdAt: z.coerce
					.date()
					.describe(
						'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
					),
				updatedAt: z.coerce
					.date()
					.describe(
						'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
					),
				title: z.coerce
					.string()
					.min(1)
					.max(255)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043C\u0435\u0442\u043A\u0438',
					),
				color: z.coerce
					.string()
					.regex(
						/^#([A-Fa-f0-9]{8}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{4}|[A-Fa-f0-9]{3})$/,
					)
					.min(4)
					.max(9)
					.describe(
						'\u0426\u0432\u0435\u0442 \u043C\u0435\u0442\u043A\u0438 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 HEX',
					),
				isSystem: z
					.boolean()
					.describe(
						'\u0421\u0438\u0441\u0442\u0435\u043C\u043D\u0430\u044F \u043C\u0435\u0442\u043A\u0430?',
					),
			}),
		),
		totalToDoPoints: z.coerce
			.number()
			.describe(
				'\u041E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043F\u0443\u043D\u043A\u0442\u043E\u0432',
			),
		doneToDoPoints: z.coerce
			.number()
			.describe(
				'\u041E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043F\u0443\u043D\u043A\u0442\u043E\u0432',
			),
		commentsCount: z.coerce
			.number()
			.describe(
				'\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432',
			),
		attachmentsCount: z.coerce
			.number()
			.describe(
				'\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u043B\u043E\u0436\u0435\u043D\u0438\u0439',
			),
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
		startedAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0437\u0430\u0434\u0430\u0447\u0438 \u0438\u0437 Open \u0432 InProgress',
			)
			.optional(),
		doneAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0437\u0430\u0434\u0430\u0447\u0438 \u0438\u0437 InProgress \u0432 Done',
			)
			.optional(),
		reviewedAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.optional(),
		rejectedAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0437\u0430\u0434\u0430\u0447\u0438 \u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u043D\u043D\u0438\u0439 \u0441\u0442\u0430\u0442\u0443\u0441 (\u043E\u0442\u043A\u0430\u0442)',
			)
			.optional(),
		completedAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0437\u0430\u0434\u0430\u0447\u0438 \u0432 \u0441\u0442\u0430\u0442\u0443\u0441 Completed',
			)
			.optional(),
		rejectReason: z.coerce
			.string()
			.describe(
				'\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043F\u0440\u0438\u0447\u0438\u043D\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u0438\u0437 \u0441\u043E\u0431\u044B\u0442\u0438\u0439, \u0433\u0434\u0435 \u043F\u0440\u043E\u0438\u0437\u043E\u0448\u0435\u043B \u043E\u0442\u043A\u0430\u0442 \u0441\u0442\u0430\u0442\u0443\u0441\u0430',
			)
			.optional(),
		rejectCount: z.coerce
			.number()
			.describe(
				'\u041E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043E\u0442\u043A\u0430\u0442\u043E\u0432 \u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u043D\u043D\u0438\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u044B',
			),
		ownerId: z.union([z.coerce.number(), z.null()]).optional(),
		owner: z.union([z.lazy(() => userEntitySchema), z.null()]).optional(),
		isArchived: z
			.boolean()
			.describe(
				'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u043B\u0438 \u0437\u0430\u0434\u0430\u0447\u0430',
			),
	}),
) as z.ZodType<ReorderTasksResponse>;
