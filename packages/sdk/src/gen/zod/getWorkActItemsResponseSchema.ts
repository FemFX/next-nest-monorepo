import { z } from 'zod';
import type { GetWorkActItemsResponse } from '../types/GetWorkActItemsResponse';

export const getWorkActItemsResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		amount: z.coerce.number().min(0).describe('\u0421\u0443\u043C\u043C\u0430'),
		comment: z.union([z.coerce.string(), z.null()]),
		workActId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		title: z.coerce.string(),
	}),
) as z.ZodType<GetWorkActItemsResponse>;
