import { z } from 'zod';
import type { UpdateGanttWorkDto } from '../types/UpdateGanttWorkDto';

export const updateGanttWorkDtoSchema = z.object({
	parentId: z.union([z.coerce.number(), z.null()]).optional(),
	startDate: z
		.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		])
		.describe(
			'\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0430\u0431\u043E\u0442\u044B',
		)
		.optional(),
	endDate: z
		.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		])
		.describe(
			'\u0414\u0430\u0442\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u044B',
		)
		.optional(),
	shouldUpdateDependencies: z
		.boolean()
		.describe(
			'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u043D\u0443\u0436\u043D\u043E \u043B\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u044F\u0442\u044C \u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438',
		)
		.optional(),
}) as z.ZodType<UpdateGanttWorkDto>;
