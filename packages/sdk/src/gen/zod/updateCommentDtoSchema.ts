import { z } from 'zod';
import type { UpdateCommentDto } from '../types/UpdateCommentDto';

export const updateCommentDtoSchema = z.object({
	isPinned: z
		.boolean()
		.describe(
			'\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D \u043B\u0438 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
		)
		.optional(),
	text: z.union([z.coerce.string(), z.null()]).optional(),
}) as z.ZodType<UpdateCommentDto>;
