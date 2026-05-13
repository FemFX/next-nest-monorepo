import { z } from 'zod';
import type { UpdateManyFoldersDto } from '../types/UpdateManyFoldersDto';

export const updateManyFoldersDtoSchema = z.object({
	ids: z.array(
		z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
	),
	data: z.object({
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
			.optional(),
		description: z.union([z.coerce.string(), z.null()]).optional(),
		parentId: z.coerce
			.number()
			.min(0)
			.describe(
				'Id \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0439 \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u0442\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u0430\u043F\u043A\u0430',
			)
			.optional(),
		allowedFileTypes: z
			.array(z.coerce.string())
			.describe(
				'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043D\u044B\u0435 \u0442\u0438\u043F\u044B \u0444\u0430\u0439\u043B\u043E\u0432',
			)
			.optional(),
		canCreateFolders: z
			.boolean()
			.describe(
				'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043F\u0430\u043F\u043E\u043A?',
			)
			.optional(),
		canCreateFiles: z
			.boolean()
			.describe(
				'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u043E\u0432?',
			)
			.optional(),
	}),
}) as z.ZodType<UpdateManyFoldersDto>;
