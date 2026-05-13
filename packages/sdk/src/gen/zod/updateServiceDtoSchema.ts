import { z } from 'zod';
import type { UpdateServiceDto } from '../types/UpdateServiceDto';

export const updateServiceDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(50)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
	type: z.enum(['Iframe']).describe('\u0422\u0438\u043F').optional(),
	payload: z.coerce.string().optional(),
	secret: z.coerce
		.string()
		.describe('\u0421\u0435\u043A\u0440\u0435\u0442')
		.optional(),
	isArchived: z
		.boolean()
		.describe(
			'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
		)
		.optional(),
}) as z.ZodType<UpdateServiceDto>;
