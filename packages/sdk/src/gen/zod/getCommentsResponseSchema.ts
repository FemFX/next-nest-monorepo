import { z } from 'zod';
import type { GetCommentsResponse } from '../types/GetCommentsResponse';
import { attachmentableEntitySchema } from './attachmentableEntitySchema';
import { commentableEntitySchema } from './commentableEntitySchema';
import { recursiveCommentEntitySchema } from './recursiveCommentEntitySchema';
import { userEntitySchema } from './userEntitySchema';

export const getCommentsResponseSchema = z.array(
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
		isPinned: z
			.boolean()
			.describe(
				'\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D \u043B\u0438 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
			),
		text: z.union([z.coerce.string(), z.null()]),
		attachments: z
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
					entityType: z.lazy(() => attachmentableEntitySchema).optional(),
					entityId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
				}),
			)
			.describe('\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u044F'),
		parentId: z.union([z.coerce.number(), z.null()]),
		user: z.union([z.lazy(() => userEntitySchema), z.null()]),
		entityType: z.union([z.lazy(() => commentableEntitySchema), z.null()]),
		entityId: z.union([z.coerce.number(), z.null()]),
		comments: z.array(z.lazy(() => recursiveCommentEntitySchema)),
	}),
) as z.ZodType<GetCommentsResponse>;
