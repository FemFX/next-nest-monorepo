import { z } from 'zod';
import type { CreateServiceDto } from '../types/CreateServiceDto';

export const createServiceDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(50)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	type: z.enum(['Iframe']).describe('\u0422\u0438\u043F'),
	payload: z.coerce.string(),
	secret: z.coerce.string().describe('\u0421\u0435\u043A\u0440\u0435\u0442'),
}) as z.ZodType<CreateServiceDto>;
