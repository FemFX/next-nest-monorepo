import { z } from 'zod';
import type { GetProjectResourcesResponse } from '../types/GetProjectResourcesResponse';
import { counterpartyCategorySchema } from './counterpartyCategorySchema';
import { counterpartyTypeSchema } from './counterpartyTypeSchema';
import { resourceTypeSchema } from './resourceTypeSchema';
import { unitMeasureEntitySchema } from './unitMeasureEntitySchema';

export const getProjectResourcesResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		type: z.lazy(() => resourceTypeSchema),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		comment: z.union([z.coerce.string(), z.null()]).optional(),
		planVolume: z.coerce
			.number()
			.describe(
				'\u041F\u043B\u0430\u043D\u043E\u0432\u044B\u0439 \u043E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
			),
		actualVolume: z.coerce
			.number()
			.describe(
				'\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
			),
		orderedVolume: z.coerce
			.number()
			.describe(
				'\u0417\u0430\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0439 \u043E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
			),
		deliveredVolume: z.coerce
			.number()
			.describe(
				'\u0414\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u043E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
			),
		orderIds: z.array(
			z.coerce
				.number()
				.min(1)
				.describe('Id \u0437\u0430\u043A\u0430\u0437\u043E\u0432'),
		),
		planUnitPrice: z.coerce
			.number()
			.describe(
				'\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
			),
		planUnitPriceDifference: z.coerce
			.number()
			.describe(
				'\u041E\u0442\u043B\u0438\u0447\u0438\u0435 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u043E\u0442 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430',
			),
		actualUnitPrice: z.coerce
			.number()
			.describe(
				'\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
			),
		actualUnitPriceDifference: z.coerce
			.number()
			.describe(
				'\u041E\u0442\u043B\u0438\u0447\u0438\u0435 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u043E\u0442 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430',
			),
		planAmount: z.coerce
			.number()
			.describe(
				'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
			),
		actualAmount: z.coerce
			.number()
			.describe(
				'\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
			),
		orderedAmount: z.coerce
			.number()
			.describe(
				'\u0417\u0430\u043A\u0430\u0437\u0430\u043D\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
			),
		actualPrice: z.coerce.number(),
		neededAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u0441\u0443\u0440\u0441',
			),
		isOverhead: z.boolean().default(false),
		isCanceled: z.boolean().default(false),
		supplier: z.union([
			z
				.object({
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
					type: z.lazy(() => counterpartyTypeSchema),
					categories: z
						.array(z.lazy(() => counterpartyCategorySchema))
						.describe(
							'\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442\u0430',
						),
					title: z.coerce
						.string()
						.min(1)
						.max(255)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442\u0430',
						),
					inn: z.union([z.coerce.string(), z.null()]),
					notes: z.union([z.coerce.string(), z.null()]),
					fullName: z.union([z.coerce.string(), z.null()]),
					shortName: z.union([z.coerce.string(), z.null()]),
					kpp: z.union([z.coerce.string(), z.null()]),
					ogrn: z.union([z.coerce.string(), z.null()]),
					okpo: z.union([z.coerce.string(), z.null()]),
					name: z.union([z.coerce.string(), z.null()]),
					surname: z.union([z.coerce.string(), z.null()]),
					patronymic: z.union([z.coerce.string(), z.null()]),
					passportSeries: z.union([z.coerce.string(), z.null()]),
					passportNumber: z.union([z.coerce.string(), z.null()]),
					passportIssueDate: z.union([
						z.union([
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.number(),
						]),
						z.null(),
					]),
					passportIssuedBy: z.union([z.coerce.string(), z.null()]),
					passportDepartmentCode: z.union([z.coerce.string(), z.null()]),
					email: z.union([z.coerce.string(), z.null()]),
					phone: z.union([z.coerce.string(), z.null()]),
					website: z.union([z.coerce.string(), z.null()]),
					legalAddress: z.union([z.coerce.string(), z.null()]),
					postalAddress: z.union([z.coerce.string(), z.null()]),
					actualAddress: z.union([z.coerce.string(), z.null()]),
					isArchived: z
						.boolean()
						.describe(
							'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D \u043B\u0438 \u044D\u0442\u043E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442',
						),
				})
				.strict(),
			z.null(),
		]),
		unitMeasure: z.lazy(() => unitMeasureEntitySchema),
		unitMeasureId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		workId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		workTitle: z.coerce.string(),
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		projectTitle: z.coerce.string(),
		resourceId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
	}),
) as z.ZodType<GetProjectResourcesResponse>;
