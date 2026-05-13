import { z } from 'zod';
import type { UpdateTaskChecklistItemDto } from '../types/UpdateTaskChecklistItemDto';

export const updateTaskChecklistItemDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe(
			'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0443\u043D\u043A\u0442\u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u043A\u0430',
		)
		.optional(),
	isChecked: z
		.boolean()
		.describe(
			'\u0421\u0442\u0430\u0442\u0443\u0441 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u043F\u0443\u043D\u043A\u0442\u0430',
		)
		.optional(),
}) as z.ZodType<UpdateTaskChecklistItemDto>;
