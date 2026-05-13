import { z } from 'zod';
import type { GetStorageItemsResponse } from '../types/GetStorageItemsResponse';
import { storageItemTypeSchema } from './storageItemTypeSchema';

export const getStorageItemsResponseSchema = z.object({
	size: z.union([z.coerce.string(), z.coerce.number()]),
	level: z.coerce
		.number()
		.describe(
			'\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u0438 \u043F\u0430\u043F\u043A\u0438',
		),
	breadcrumbs: z
		.array(
			z.object({
				title: z.coerce
					.string()
					.min(1)
					.max(255)
					.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
				folderId: z.coerce
					.number()
					.min(0)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					),
			}),
		)
		.describe(
			'\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u043E\u043D\u043D\u0430\u044F \u0446\u0435\u043F\u043E\u0447\u043A\u0430 \u043F\u0430\u043F\u043E\u043A',
		),
	items: z.array(
		z.object({
			id: z.coerce
				.number()
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430',
				),
			order: z.coerce
				.number()
				.describe(
					'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430',
				),
			type: z.lazy(() => storageItemTypeSchema),
			title: z.coerce
				.string()
				.describe(
					'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430',
				),
			size: z.union([z.coerce.string(), z.coerce.number()]),
			folderId: z.coerce
				.number()
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u044D\u043B\u0435\u043C\u0435\u043D\u0442',
				)
				.optional(),
			object: z
				.object({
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
				})
				.optional(),
			foldersCount: z.coerce
				.number()
				.describe(
					'\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0445 \u043F\u0430\u043F\u043E\u043A',
				),
			filesCount: z.coerce
				.number()
				.describe(
					'\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0445 \u0444\u0430\u0439\u043B\u043E\u0432',
				),
			itemsCount: z.coerce
				.number()
				.describe(
					'\u041E\u0431\u0449\u0435\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432',
				),
			allowedFileTypes: z
				.array(z.coerce.string())
				.describe(
					'\u0421\u043F\u0438\u0441\u043E\u043A \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043D\u044B\u0445 \u0442\u0438\u043F\u043E\u0432 \u0444\u0430\u0439\u043B\u043E\u0432',
				),
			canCreateFolders: z
				.boolean()
				.describe(
					'\u0424\u043B\u0430\u0433, \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439, \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043F\u0430\u043F\u043E\u043A',
				),
			canCreateFiles: z
				.boolean()
				.describe(
					'\u0424\u043B\u0430\u0433, \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439, \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u043E\u0432',
				),
			isSystem: z
				.boolean()
				.describe(
					'\u0424\u043B\u0430\u0433, \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u043C',
				),
			projectWorkId: z.union([z.coerce.number(), z.null()]).optional(),
			projectStageId: z.union([z.coerce.number(), z.null()]).optional(),
			projectReportId: z.union([z.coerce.number(), z.null()]).optional(),
			createdAt: z
				.union([
					z.coerce.date(),
					z.coerce.date(),
					z.coerce.date(),
					z.coerce.number(),
				])
				.describe(
					'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430',
				),
			updatedAt: z
				.union([
					z.coerce.date(),
					z.coerce.date(),
					z.coerce.date(),
					z.coerce.number(),
				])
				.describe(
					'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430',
				),
		}),
	),
}) as z.ZodType<GetStorageItemsResponse>;
