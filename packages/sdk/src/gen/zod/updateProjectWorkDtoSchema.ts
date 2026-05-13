import { z } from 'zod';
import type { UpdateProjectWorkDto } from '../types/UpdateProjectWorkDto';
import { projectWorkStatusSchema } from './projectWorkStatusSchema';

export const updateProjectWorkDtoSchema = z.object({
	unitMeasureId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		)
		.optional(),
	comment: z.union([z.coerce.string(), z.null()]).optional(),
	volume: z.coerce.number().optional(),
	unitPrice: z.coerce.number().optional(),
	subcontractorIds: z
		.array(
			z.coerce
				.number()
				.min(1)
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
				),
		)
		.optional(),
	startedAt: z
		.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		])
		.describe(
			'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0430\u0431\u043E\u0442\u044B',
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
			'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u044B',
		)
		.optional(),
	isCanceled: z.boolean().default(false).optional(),
	workPrice: z.coerce.number().optional(),
	materialPrice: z.coerce.number().optional(),
	otherExpenses: z.coerce.number().optional(),
	factStartedAt: z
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
	factCompletedAt: z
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
	dependencies: z
		.array(
			z.coerce
				.number()
				.min(1)
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
				),
		)
		.describe(
			'\u0421\u043F\u0438\u0441\u043E\u043A \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u043E\u0432 \u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0435\u0439',
		)
		.optional(),
	status: z.lazy(() => projectWorkStatusSchema).optional(),
	actualPrice: z.coerce.number().optional(),
	resourcesCoefficient: z.coerce
		.number()
		.describe(
			'\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442, \u0434\u043B\u044F \u043F\u0435\u0440\u0435\u0440\u0430\u0441\u0447\u0435\u0442\u0430 \u0440\u0435\u0441\u0443\u0440\u0441\u043E\u0432',
		)
		.optional(),
	shouldUpdateDependencies: z.boolean().optional(),
}) as z.ZodType<UpdateProjectWorkDto>;
