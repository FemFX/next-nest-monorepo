import { z } from 'zod';
import type { GetGanttDataResponse } from '../types/GetGanttDataResponse';
import { projectWorkStatusSchema } from './projectWorkStatusSchema';

export const getGanttDataResponseSchema = z.object({
	deadline: z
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
	realDeadline: z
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
	links: z
		.array(
			z.object({
				id: z.coerce
					.string()
					.describe(
						'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0432\u044F\u0437\u0438',
					),
				source: z.coerce
					.string()
					.describe(
						'\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u0432\u044F\u0437\u0438 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 "work-{id}"',
					),
				target: z.coerce
					.string()
					.describe(
						'\u0426\u0435\u043B\u044C \u0441\u0432\u044F\u0437\u0438 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 "work-{id}"',
					),
				type: z.coerce
					.string()
					.describe(
						'\u0422\u0438\u043F \u0441\u0432\u044F\u0437\u0438, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 "finish_to_start" \u043E\u0431\u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u043A "0"',
					),
				editable: z
					.boolean()
					.describe(
						'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u043C\u043E\u0436\u043D\u043E \u043B\u0438 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0432\u044F\u0437\u044C',
					),
			}),
		)
		.describe(
			'\u0421\u043F\u0438\u0441\u043E\u043A \u0441\u0432\u044F\u0437\u0435\u0439 \u0432 \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C\u0435 \u0413\u0430\u043D\u0442\u0430',
		),
	tasks: z
		.array(
			z.object({
				id: z.coerce
					.string()
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 "type-id"',
					),
				title: z.coerce
					.string()
					.describe(
						'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438',
					),
				startDate: z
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
				endDate: z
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
				planStartDate: z
					.union([
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.number(),
					])
					.describe(
						'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0434\u0430\u0447\u0438',
					),
				planEndDate: z
					.union([
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.date(),
						z.coerce.number(),
					])
					.describe(
						'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0437\u0430\u0434\u0430\u0447\u0438',
					),
				order: z.coerce
					.number()
					.describe(
						'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0437\u0430\u0434\u0430\u0447\u0438',
					),
				open: z
					.boolean()
					.describe(
						'\u041E\u0442\u043A\u0440\u044B\u0442\u0430 \u043B\u0438 \u0437\u0430\u0434\u0430\u0447\u0430',
					)
					.optional(),
				readonly: z
					.boolean()
					.describe(
						'\u0417\u0430\u0434\u0430\u0447\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F',
					)
					.optional(),
				parent: z.coerce
					.string()
					.describe(
						'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0433\u043E \u044D\u0442\u0430\u043F\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 "stage-id"',
					)
					.optional(),
				status: z.lazy(() => projectWorkStatusSchema).optional(),
				isOverhead: z.boolean(),
			}),
		)
		.describe(
			'\u0421\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0434\u0430\u0447 \u0432 \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C\u0435 \u0413\u0430\u043D\u0442\u0430',
		),
}) as z.ZodType<GetGanttDataResponse>;
