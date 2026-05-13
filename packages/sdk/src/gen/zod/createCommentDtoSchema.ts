import { z } from 'zod';
import type { CreateCommentDto } from '../types/CreateCommentDto';
import { commentableEntitySchema } from './commentableEntitySchema';

export const createCommentDtoSchema = z.object({
	entityType: z.lazy(() => commentableEntitySchema),
	entityId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
	isPinned: z
		.boolean()
		.describe(
			'\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D \u043B\u0438 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
		)
		.optional(),
	text: z.union([z.coerce.string(), z.null()]).optional(),
	attachments: z
		.array(
			z.object({
				title: z.coerce
					.string()
					.min(1)
					.max(255)
					.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
				objectId: z.coerce
					.string()
					.describe(
						'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435',
					),
			}),
		)
		.optional(),
	parentId: z.union([z.coerce.number(), z.null()]).optional(),
}) as z.ZodType<CreateCommentDto>;
