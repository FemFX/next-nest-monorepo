import { z } from 'zod';
import type { UpdateProjectWorkChecklistItemDto } from '../types/UpdateProjectWorkChecklistItemDto';

export const updateProjectWorkChecklistItemDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
	isChecked: z
		.boolean()
		.describe('\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E?')
		.optional(),
}) as z.ZodType<UpdateProjectWorkChecklistItemDto>;
