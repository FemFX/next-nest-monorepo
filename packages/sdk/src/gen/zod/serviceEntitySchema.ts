import { z } from 'zod';
import type { ServiceEntity } from '../types/ServiceEntity';

export const serviceEntitySchema = z.object({
	id: z.coerce
		.number()
		.int()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
	createdAt: z.coerce
		.date()
		.describe(
			'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
		),
	updatedAt: z.coerce
		.date()
		.describe(
			'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
		),
	title: z.coerce
		.string()
		.min(1)
		.max(50)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	type: z.enum(['Iframe']).describe('\u0422\u0438\u043F'),
	payload: z.coerce.string(),
	secret: z.coerce.string().describe('\u0421\u0435\u043A\u0440\u0435\u0442'),
	ttl: z.coerce
		.number()
		.min(0)
		.describe(
			'\u0412\u0440\u0435\u043C\u044F \u0436\u0438\u0437\u043D\u0438 \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445',
		),
}) as z.ZodType<ServiceEntity>;
