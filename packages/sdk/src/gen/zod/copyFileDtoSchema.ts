import { z } from 'zod';
import type { CopyFileDto } from '../types/CopyFileDto';

export const copyFileDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	destinationId: z.coerce
		.number()
		.min(0)
		.describe(
			'Id \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043A\u043E\u043F\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0444\u0430\u0439\u043B',
		),
}) as z.ZodType<CopyFileDto>;
