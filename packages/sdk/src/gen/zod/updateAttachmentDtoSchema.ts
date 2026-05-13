import { z } from 'zod';
import type { UpdateAttachmentDto } from '../types/UpdateAttachmentDto';

export const updateAttachmentDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
}) as z.ZodType<UpdateAttachmentDto>;
