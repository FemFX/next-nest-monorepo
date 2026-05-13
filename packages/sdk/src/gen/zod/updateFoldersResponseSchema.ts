import { z } from 'zod';
import type { UpdateFoldersResponse } from '../types/UpdateFoldersResponse';
import { userEntitySchema } from './userEntitySchema';

export const updateFoldersResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(0)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		description: z.union([z.coerce.string(), z.null()]),
		parentId: z.coerce
			.number()
			.min(0)
			.describe(
				'Id \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0439 \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u0442\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u0430\u043F\u043A\u0430',
			),
		projectMediaFilesId: z.union([z.coerce.number(), z.null()]),
		allowedFileTypes: z
			.array(z.coerce.string())
			.describe(
				'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043D\u044B\u0435 \u0442\u0438\u043F\u044B \u0444\u0430\u0439\u043B\u043E\u0432',
			),
		canCreateFolders: z
			.boolean()
			.describe(
				'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u043E\u0432?',
			),
		canCreateFiles: z
			.boolean()
			.describe(
				'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u043E\u0432?',
			),
		isSystem: z
			.boolean()
			.describe(
				'\u0424\u043B\u0430\u0433 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0439 \u043F\u0430\u043F\u043A\u0438',
			),
		createdAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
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
		folders: z
			.array(
				z.object({
					id: z.coerce
						.number()
						.min(0)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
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
					parentId: z.coerce
						.number()
						.min(0)
						.describe(
							'Id \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0439 \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u0442\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u0430\u043F\u043A\u0430',
						),
					projectMediaFilesId: z.union([z.coerce.number(), z.null()]),
					allowedFileTypes: z
						.array(z.coerce.string())
						.describe(
							'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043D\u044B\u0435 \u0442\u0438\u043F\u044B \u0444\u0430\u0439\u043B\u043E\u0432',
						),
					canCreateFolders: z
						.boolean()
						.describe(
							'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u043E\u0432?',
						),
					canCreateFiles: z
						.boolean()
						.describe(
							'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u043E\u0432?',
						),
					isSystem: z
						.boolean()
						.describe(
							'\u0424\u043B\u0430\u0433 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0439 \u043F\u0430\u043F\u043A\u0438',
						),
					createdAt: z
						.union([
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.date(),
							z.coerce.number(),
						])
						.describe(
							'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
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
				'\u041F\u0430\u043F\u043A\u0438, \u043D\u0430\u0445\u043E\u0434\u044F\u0449\u0438\u0435\u0441\u044F \u0432 \u044D\u0442\u043E\u0439 \u043F\u0430\u043F\u043A\u0435',
			),
		files: z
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
				}),
			)
			.describe(
				'\u0424\u0430\u0439\u043B\u044B, \u043D\u0430\u0445\u043E\u0434\u044F\u0449\u0438\u0435\u0441\u044F \u0432 \u044D\u0442\u043E\u0439 \u043F\u0430\u043F\u043A\u0435',
			),
	}),
) as z.ZodType<UpdateFoldersResponse>;
