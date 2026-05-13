import { z } from 'zod';
import type { CreateFileVersionDto } from '../types/CreateFileVersionDto';

export const createFileVersionDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	objectId: z.coerce
		.string()
		.describe(
			'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
		),
}) as z.ZodType<CreateFileVersionDto>;
