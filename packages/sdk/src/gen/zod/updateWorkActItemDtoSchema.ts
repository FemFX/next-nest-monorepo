import { z } from 'zod';
import type { UpdateWorkActItemDto } from '../types/UpdateWorkActItemDto';

export const updateWorkActItemDtoSchema = z.object({
	amount: z.coerce
		.number()
		.min(0)
		.describe('\u0421\u0443\u043C\u043C\u0430')
		.optional(),
	comment: z.coerce.string().optional(),
}) as z.ZodType<UpdateWorkActItemDto>;
