import { z } from 'zod';
import type { ReorderProjectsResponse } from '../types/ReorderProjectsResponse';
import { companyLegalEntitySchema } from './companyLegalEntitySchema';
import { counterpartyCategorySchema } from './counterpartyCategorySchema';
import { counterpartyTypeSchema } from './counterpartyTypeSchema';
import { prioritySchema } from './prioritySchema';
import { projectStatusSchema } from './projectStatusSchema';
import { userEntitySchema } from './userEntitySchema';

export const reorderProjectsResponseSchema = z.array(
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
		coverId: z.union([z.coerce.string(), z.null()]).optional(),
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
		priority: z.lazy(() => prioritySchema),
		status: z.lazy(() => projectStatusSchema),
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
		title: z.coerce
			.string()
			.describe(
				'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		description: z.union([z.coerce.string(), z.null()]).optional(),
		notes: z.union([z.coerce.string(), z.null()]).optional(),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
		yMapsUrl: z.coerce
			.string()
			.describe(
				'\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u042F\u043D\u0434\u0435\u043A\u0441 \u043A\u0430\u0440\u0442\u044B',
			)
			.optional(),
		latitude: z.coerce
			.number()
			.describe('\u0428\u0438\u0440\u043E\u0442\u0430'),
		longitude: z.coerce
			.number()
			.describe('\u0414\u043E\u043B\u0433\u043E\u0442\u0430'),
		address: z.coerce.string().describe('\u0410\u0434\u0440\u0435\u0441'),
		cadastralNumber: z.coerce
			.string()
			.describe(
				'\u041A\u0430\u0434\u0430\u0441\u0442\u0440\u043E\u0432\u044B\u0439 \u043D\u043E\u043C\u0435\u0440',
			),
		distanceFromMKAD: z.coerce
			.number()
			.describe(
				'\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043E\u0442 \u041C\u041A\u0410\u0414',
			),
		contractNumber: z.union([z.coerce.string(), z.null()]).optional(),
		contractSignedDate: z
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
		contractAmount: z.coerce
			.number()
			.describe(
				'\u0421\u0443\u043C\u043C\u0430 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430',
			),
		contractDuration: z.coerce
			.number()
			.describe(
				'\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430',
			),
		contractDeadline: z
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
		duration: z.coerce
			.number()
			.describe(
				'\u0418\u0442\u043E\u0433\u043E\u0432\u0430\u044F \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C',
			),
		amount: z.coerce
			.number()
			.describe(
				'\u0418\u0442\u043E\u0433\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
			),
		completedWorksCount: z.coerce
			.number()
			.describe(
				'\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0431\u043E\u0442',
			),
		totalWorksCount: z.coerce
			.number()
			.describe(
				'\u041E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0440\u0430\u0431\u043E\u0442',
			),
		worksProgress: z.coerce
			.number()
			.describe(
				'\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442 (\u0432 \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u0430\u0445)',
			),
		completedTasksCount: z.coerce
			.number()
			.describe(
				'\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u0434\u0430\u0447',
			),
		totalTasksCount: z.coerce
			.number()
			.describe(
				'\u041E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0430\u0434\u0430\u0447',
			),
		tasksProgress: z.coerce
			.number()
			.describe(
				'\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u0437\u0430\u0434\u0430\u0447 (\u0432 \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u0430\u0445)',
			),
		isArchived: z
			.boolean()
			.describe(
				'\u041F\u0440\u043E\u0435\u043A\u0442 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D?',
			),
		projectDocumentationFiles: z.array(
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
				title: z.coerce.string(),
				needBeforeStart: z.boolean(),
				projectId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					),
				file: z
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
					})
					.optional(),
				fileId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					)
					.optional(),
			}),
		),
		contractScan: z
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
						.describe('MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430'),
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
					architecturalContractScanId: z.union([z.coerce.number(), z.null()]),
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
			})
			.optional(),
		contractTemplate: z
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
						.describe('MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430'),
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
					architecturalContractScanId: z.union([z.coerce.number(), z.null()]),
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
			})
			.optional(),
		isContractSigned: z.boolean(),
		members: z
			.array(
				z.object({
					projectId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
						),
					user: z.lazy(() => userEntitySchema),
					userId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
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
			.describe(
				'\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		folderId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0430\u043F\u043A\u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		documentsFolderId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0430\u043F\u043A\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		mediaFilesFolderId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0430\u043F\u043A\u0438 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		architecturalDocumentsFolderId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0434\u043B\u044F \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u043E\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		client: z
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
			.optional(),
		company: z.lazy(() => companyLegalEntitySchema).optional(),
	}),
) as z.ZodType<ReorderProjectsResponse>;
