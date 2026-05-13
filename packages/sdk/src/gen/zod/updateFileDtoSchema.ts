import { z } from 'zod';
import type { UpdateFileDto } from '../types/UpdateFileDto';

export const updateFileDtoSchema = z.object({
	order: z.coerce
		.number()
		.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430')
		.optional(),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	folderId: z.coerce
		.number()
		.min(0)
		.describe(
			'Id \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
		)
		.optional(),
}) as z.ZodType<UpdateFileDto>;
