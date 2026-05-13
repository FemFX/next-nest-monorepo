import { z } from 'zod';
import type { ReorderProjectStagesResponse } from '../types/ReorderProjectStagesResponse';
import { attachmentableEntitySchema } from './attachmentableEntitySchema';
import { counterpartyCategorySchema } from './counterpartyCategorySchema';
import { counterpartyTypeSchema } from './counterpartyTypeSchema';
import { projectIssueTypeSchema } from './projectIssueTypeSchema';
import { projectWorkStatusSchema } from './projectWorkStatusSchema';
import { resourceTypeSchema } from './resourceTypeSchema';
import { unitMeasureEntitySchema } from './unitMeasureEntitySchema';
import { userEntitySchema } from './userEntitySchema';

export const reorderProjectStagesResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		title: z.coerce
			.string()
			.describe(
				'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u044D\u0442\u0430\u043F\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		description: z.union([z.coerce.string(), z.null()]).optional(),
		startedAt: z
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
		completedAt: z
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
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		stageId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430 \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435',
			),
		amount: z.coerce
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
		works: z
			.array(
				z.object({
					id: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u044B',
						),
					order: z.coerce
						.number()
						.describe(
							'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0440\u0430\u0431\u043E\u0442\u044B',
						),
					title: z.coerce
						.string()
						.describe(
							'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B',
						),
					comment: z.union([z.coerce.string(), z.null()]).optional(),
					planVolume: z.coerce
						.number()
						.min(0)
						.describe(
							'\u041F\u043B\u0430\u043D\u043E\u0432\u044B\u0439 \u043E\u0431\u044A\u0435\u043C \u0440\u0430\u0431\u043E\u0442\u044B',
						),
					actualVolume: z.coerce
						.number()
						.min(0)
						.describe(
							'\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0431\u044A\u0435\u043C \u0440\u0430\u0431\u043E\u0442\u044B',
						),
					planAmount: z.coerce
						.number()
						.describe(
							'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
						),
					planResourcesAmount: z.coerce
						.number()
						.describe(
							'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
						),
					actualAmount: z.coerce
						.number()
						.describe(
							'\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
						),
					actualResourcesAmount: z.coerce
						.number()
						.describe(
							'\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u0440\u0435\u0441\u0443\u0440\u0441\u043E\u0432',
						),
					orderedAmount: z.coerce
						.number()
						.describe(
							'\u0417\u0430\u043A\u0430\u0437\u0430\u043D\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
						),
					actualPrice: z.coerce.number(),
					planWorkPrice: z.coerce.number(),
					planMaterialPrice: z.coerce.number(),
					planOtherExpenses: z.coerce.number(),
					actualWorkPrice: z.coerce.number(),
					actualMaterialPrice: z.coerce.number(),
					actualOtherExpenses: z.coerce.number(),
					planUnitPrice: z.coerce
						.number()
						.min(0)
						.describe(
							'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0440\u0430\u0431\u043E\u0442\u044B',
						),
					actualUnitPrice: z.coerce
						.number()
						.min(0)
						.describe(
							'\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0440\u0430\u0431\u043E\u0442\u044B',
						),
					unitMeasureId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						),
					referencesUnitMeasureId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						),
					planUnitPriceDifference: z.coerce
						.number()
						.describe(
							'\u0420\u0430\u0437\u043D\u0438\u0446\u0430 \u0432 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0440\u0430\u0431\u043E\u0442\u044B \u043F\u043E \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044E \u0441\u043E \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u043E\u043C',
						),
					actualUnitPriceDifference: z.coerce
						.number()
						.describe(
							'\u0420\u0430\u0437\u043D\u0438\u0446\u0430 \u0432 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0440\u0430\u0431\u043E\u0442\u044B \u043F\u043E \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044E \u0441\u043E \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u043E\u043C',
						),
					stageId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430, \u0432 \u0440\u0430\u043C\u043A\u0430\u0445 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0440\u0430\u0431\u043E\u0442\u0430',
						),
					stageTitle: z.coerce
						.string()
						.describe(
							'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u044D\u0442\u0430\u043F\u0430, \u0432 \u0440\u0430\u043C\u043A\u0430\u0445 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0440\u0430\u0431\u043E\u0442\u0430',
						),
					workId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u044B \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435',
						),
					startedAt: z
						.union([
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.number(),
						])
						.describe(
							'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0430\u0431\u043E\u0442\u044B',
						),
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
					completedAt: z
						.union([
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.number(),
						])
						.describe(
							'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u044B',
						),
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
						),
					subcontractors: z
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
							}),
						)
						.describe(
							'\u0421\u0443\u0431\u043F\u043E\u0434\u0440\u044F\u0434\u0447\u0438\u043A\u0438, \u0443\u0447\u0430\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0432 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0438 \u0440\u0430\u0431\u043E\u0442\u044B',
						),
					status: z.lazy(() => projectWorkStatusSchema),
					resources: z
						.array(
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
											passportDepartmentCode: z.union([
												z.coerce.string(),
												z.null(),
											]),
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
						)
						.describe(
							'\u0421\u043F\u0438\u0441\u043E\u043A \u0440\u0435\u0441\u0443\u0440\u0441\u043E\u0432, \u0437\u0430\u0434\u0435\u0439\u0441\u0442\u0432\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435',
						),
					unitMeasure: z.lazy(() => unitMeasureEntitySchema),
					checklistItems: z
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
									.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
								isChecked: z
									.boolean()
									.describe(
										'\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E?',
									),
								workId: z.coerce
									.number()
									.min(1)
									.describe(
										'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u044B \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
									),
								order: z.coerce
									.number()
									.min(0)
									.describe(
										'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438',
									),
							}),
						)
						.describe(
							'\u0421\u043F\u0438\u0441\u043E\u043A \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u043E\u0432, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0441 \u0440\u0430\u0431\u043E\u0442\u043E\u0439',
						),
					mediaFiles: z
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
								file: z.object({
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
										.describe(
											'\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430',
										),
									title: z.coerce
										.string()
										.min(1)
										.max(255)
										.describe(
											'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
										),
									description: z.union([z.coerce.string(), z.null()]),
									object: z.object({
										id: z.coerce
											.string()
											.describe(
												'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
											),
										hash: z.coerce
											.string()
											.describe(
												'SHA256 \u0445\u0435\u0448 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
											),
										size: z.union([z.coerce.string(), z.coerce.number()]),
										extension: z.coerce
											.string()
											.describe(
												'\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430',
											),
										originalFilename: z.coerce
											.string()
											.describe(
												'\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u0438\u0437 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
											),
										mimeType: z.coerce
											.string()
											.describe(
												'MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430',
											),
										hasThumbnail: z
											.boolean()
											.describe(
												'\u0415\u0441\u0442\u044C \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430 \u0444\u0430\u0439\u043B\u0430?',
											),
										uploadedAt: z
											.union([
												z.coerce.date(),
												z.coerce.date(),
												z.coerce.date(),
												z.coerce.number(),
											])
											.describe(
												'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
											),
									}),
									folderId: z.coerce
										.number()
										.min(0)
										.describe(
											'Id \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
										),
									relations: z.object({
										projectReportId: z.union([z.coerce.number(), z.null()]),
										projectStageId: z.union([z.coerce.number(), z.null()]),
										projectWorkId: z.union([z.coerce.number(), z.null()]),
										projectArchitecturalDocumentationId: z.union([
											z.coerce.number(),
											z.null(),
										]),
										agreementScanId: z.union([z.coerce.number(), z.null()]),
										agreementTemplateId: z.union([z.coerce.number(), z.null()]),
										contractScanId: z.union([z.coerce.number(), z.null()]),
										contractTemplateId: z.union([z.coerce.number(), z.null()]),
										architecturalContractScanId: z.union([
											z.coerce.number(),
											z.null(),
										]),
										architecturalContractTemplateId: z.union([
											z.coerce.number(),
											z.null(),
										]),
										projectMediaFileId: z.union([z.coerce.number(), z.null()]),
									}),
									previousVersions: z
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
														'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
													),
												description: z.union([z.coerce.string(), z.null()]),
												object: z.object({
													id: z.coerce
														.string()
														.describe(
															'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
														),
													hash: z.coerce
														.string()
														.describe(
															'SHA256 \u0445\u0435\u0448 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
														),
													size: z.union([z.coerce.string(), z.coerce.number()]),
													extension: z.coerce
														.string()
														.describe(
															'\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430',
														),
													originalFilename: z.coerce
														.string()
														.describe(
															'\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u0438\u0437 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
														),
													mimeType: z.coerce
														.string()
														.describe(
															'MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430',
														),
													hasThumbnail: z
														.boolean()
														.describe(
															'\u0415\u0441\u0442\u044C \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430 \u0444\u0430\u0439\u043B\u0430?',
														),
													uploadedAt: z
														.union([
															z.coerce.date(),
															z.coerce.date(),
															z.coerce.date(),
															z.coerce.number(),
														])
														.describe(
															'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
														),
												}),
												objectId: z.coerce
													.string()
													.describe(
														'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
													),
												fileId: z.coerce
													.number()
													.min(1)
													.describe(
														'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0430\u0439\u043B\u0430',
													),
												uploadedAt: z
													.union([
														z.coerce.date(),
														z.coerce.date(),
														z.coerce.date(),
														z.coerce.number(),
													])
													.describe(
														'\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0430\u0439\u043B\u0430',
													),
											}),
										)
										.describe(
											'\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0445 \u0432\u0435\u0440\u0441\u0438\u0439 \u0444\u0430\u0439\u043B\u0430',
										),
									isSystem: z
										.boolean()
										.describe(
											'\u0424\u043B\u0430\u0433, \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u0444\u0430\u0439\u043B \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u043C',
										),
									owner: z.union([z.lazy(() => userEntitySchema), z.null()]),
									uploadedAt: z
										.union([
											z.coerce.date(),
											z.coerce.date(),
											z.coerce.date(),
											z.coerce.number(),
										])
										.describe(
											'\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0430\u0439\u043B\u0430',
										),
								}),
								workId: z.union([z.coerce.number(), z.null()]).optional(),
								stageId: z.union([z.coerce.number(), z.null()]).optional(),
								reportId: z.union([z.coerce.number(), z.null()]).optional(),
								workTitle: z.coerce.string().optional(),
								stageTitle: z.coerce.string().optional(),
								reportTitle: z.coerce.string().optional(),
								startedAt: z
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
								completedAt: z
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
							}),
						)
						.describe(
							'\u041C\u0435\u0434\u0438\u0430, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441 \u0440\u0430\u0431\u043E\u0442\u043E\u0439',
						),
					issues: z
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
								type: z.lazy(() => projectIssueTypeSchema),
								title: z.coerce
									.string()
									.min(1)
									.max(255)
									.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
								description: z.union([z.coerce.string(), z.null()]),
								resolvedAt: z.union([
									z.union([
										z.coerce.date(),
										z.coerce.date(),
										z.coerce.date(),
										z.coerce.number(),
									]),
									z.null(),
								]),
								revealedAt: z.union([
									z.union([
										z.coerce.date(),
										z.coerce.date(),
										z.coerce.date(),
										z.coerce.number(),
									]),
									z.null(),
								]),
								dueDate: z.union([
									z.coerce.date(),
									z.coerce.date(),
									z.coerce.date(),
									z.coerce.number(),
								]),
								attachments: z.array(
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
											.describe(
												'\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430',
											),
										title: z.coerce
											.string()
											.min(1)
											.max(255)
											.describe(
												'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
											),
										object: z.object({
											id: z.coerce
												.string()
												.describe(
													'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
												),
											hash: z.coerce
												.string()
												.describe(
													'SHA256 \u0445\u0435\u0448 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
												),
											size: z.union([z.coerce.string(), z.coerce.number()]),
											extension: z.coerce
												.string()
												.describe(
													'\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430',
												),
											originalFilename: z.coerce
												.string()
												.describe(
													'\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u0438\u0437 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
												),
											mimeType: z.coerce
												.string()
												.describe(
													'MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430',
												),
											hasThumbnail: z
												.boolean()
												.describe(
													'\u0415\u0441\u0442\u044C \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430 \u0444\u0430\u0439\u043B\u0430?',
												),
											uploadedAt: z
												.union([
													z.coerce.date(),
													z.coerce.date(),
													z.coerce.date(),
													z.coerce.number(),
												])
												.describe(
													'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
												),
										}),
										ownerId: z.union([z.coerce.number(), z.null()]).optional(),
										entityType: z
											.lazy(() => attachmentableEntitySchema)
											.optional(),
										entityId: z.coerce
											.number()
											.min(1)
											.describe(
												'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
											)
											.optional(),
									}),
								),
								projectWorkId: z.coerce
									.number()
									.min(1)
									.describe(
										'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
									),
								projectWorkTitle: z.coerce.string(),
							}),
						)
						.describe(
							'\u041F\u0440\u043E\u0431\u043B\u0435\u043C\u044B, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441 \u0440\u0430\u0431\u043E\u0442\u043E\u0439',
						),
					workActIds: z.array(
						z.coerce
							.number()
							.min(1)
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							),
					),
					isOverhead: z.boolean().default(false),
					isCanceled: z.boolean().default(false),
				}),
			)
			.describe(
				'\u0421\u043F\u0438\u0441\u043E\u043A \u0440\u0430\u0431\u043E\u0442 \u0432 \u0440\u0430\u043C\u043A\u0430\u0445 \u044D\u0442\u0430\u043F\u0430',
			),
		checklistItems: z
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
						.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
					isChecked: z
						.boolean()
						.describe(
							'\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E?',
						),
					stageId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
						),
					order: z.coerce
						.number()
						.min(0)
						.describe(
							'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438',
						),
				}),
			)
			.describe(
				'\u0421\u043F\u0438\u0441\u043E\u043A \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u043E\u0432 \u044D\u0442\u0430\u043F\u0430',
			),
		mediaFiles: z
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
					file: z.object({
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
							.describe(
								'\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430',
							),
						title: z.coerce
							.string()
							.min(1)
							.max(255)
							.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
						description: z.union([z.coerce.string(), z.null()]),
						object: z.object({
							id: z.coerce
								.string()
								.describe(
									'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
								),
							hash: z.coerce
								.string()
								.describe(
									'SHA256 \u0445\u0435\u0448 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
								),
							size: z.union([z.coerce.string(), z.coerce.number()]),
							extension: z.coerce
								.string()
								.describe(
									'\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430',
								),
							originalFilename: z.coerce
								.string()
								.describe(
									'\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u0438\u0437 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
								),
							mimeType: z.coerce
								.string()
								.describe(
									'MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430',
								),
							hasThumbnail: z
								.boolean()
								.describe(
									'\u0415\u0441\u0442\u044C \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430 \u0444\u0430\u0439\u043B\u0430?',
								),
							uploadedAt: z
								.union([
									z.coerce.date(),
									z.coerce.date(),
									z.coerce.date(),
									z.coerce.number(),
								])
								.describe(
									'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
								),
						}),
						folderId: z.coerce
							.number()
							.min(0)
							.describe(
								'Id \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
							),
						relations: z.object({
							projectReportId: z.union([z.coerce.number(), z.null()]),
							projectStageId: z.union([z.coerce.number(), z.null()]),
							projectWorkId: z.union([z.coerce.number(), z.null()]),
							projectArchitecturalDocumentationId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							agreementScanId: z.union([z.coerce.number(), z.null()]),
							agreementTemplateId: z.union([z.coerce.number(), z.null()]),
							contractScanId: z.union([z.coerce.number(), z.null()]),
							contractTemplateId: z.union([z.coerce.number(), z.null()]),
							architecturalContractScanId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							architecturalContractTemplateId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							projectMediaFileId: z.union([z.coerce.number(), z.null()]),
						}),
						previousVersions: z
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
											'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
										),
									description: z.union([z.coerce.string(), z.null()]),
									object: z.object({
										id: z.coerce
											.string()
											.describe(
												'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
											),
										hash: z.coerce
											.string()
											.describe(
												'SHA256 \u0445\u0435\u0448 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
											),
										size: z.union([z.coerce.string(), z.coerce.number()]),
										extension: z.coerce
											.string()
											.describe(
												'\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430',
											),
										originalFilename: z.coerce
											.string()
											.describe(
												'\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u0438\u0437 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
											),
										mimeType: z.coerce
											.string()
											.describe(
												'MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430',
											),
										hasThumbnail: z
											.boolean()
											.describe(
												'\u0415\u0441\u0442\u044C \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430 \u0444\u0430\u0439\u043B\u0430?',
											),
										uploadedAt: z
											.union([
												z.coerce.date(),
												z.coerce.date(),
												z.coerce.date(),
												z.coerce.number(),
											])
											.describe(
												'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
											),
									}),
									objectId: z.coerce
										.string()
										.describe(
											'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
										),
									fileId: z.coerce
										.number()
										.min(1)
										.describe(
											'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0430\u0439\u043B\u0430',
										),
									uploadedAt: z
										.union([
											z.coerce.date(),
											z.coerce.date(),
											z.coerce.date(),
											z.coerce.number(),
										])
										.describe(
											'\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0430\u0439\u043B\u0430',
										),
								}),
							)
							.describe(
								'\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0445 \u0432\u0435\u0440\u0441\u0438\u0439 \u0444\u0430\u0439\u043B\u0430',
							),
						isSystem: z
							.boolean()
							.describe(
								'\u0424\u043B\u0430\u0433, \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u0444\u0430\u0439\u043B \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u043C',
							),
						owner: z.union([z.lazy(() => userEntitySchema), z.null()]),
						uploadedAt: z
							.union([
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.number(),
							])
							.describe(
								'\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0430\u0439\u043B\u0430',
							),
					}),
					workId: z.union([z.coerce.number(), z.null()]).optional(),
					stageId: z.union([z.coerce.number(), z.null()]).optional(),
					reportId: z.union([z.coerce.number(), z.null()]).optional(),
					workTitle: z.coerce.string().optional(),
					stageTitle: z.coerce.string().optional(),
					reportTitle: z.coerce.string().optional(),
					startedAt: z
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
					completedAt: z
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
				}),
			)
			.describe(
				'\u041C\u0435\u0434\u0438\u0430, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441 \u0440\u0430\u0431\u043E\u0442\u043E\u0439',
			),
		isOverhead: z.boolean().default(false),
		isCanceled: z.boolean().default(false),
	}),
) as z.ZodType<ReorderProjectStagesResponse>;
