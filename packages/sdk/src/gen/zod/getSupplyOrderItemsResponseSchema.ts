import { z } from 'zod';
import type { GetSupplyOrderItemsResponse } from '../types/GetSupplyOrderItemsResponse';

export const getSupplyOrderItemsResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		volume: z.coerce
			.number()
			.min(0)
			.describe(
				'\u041E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
			),
		unitPrice: z.coerce
			.number()
			.min(0)
			.describe('\u0426\u0435\u043D\u0430 \u0437\u0430 \u0435\u0434'),
		comment: z.union([z.coerce.string(), z.null()]),
		supplyOrderId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		title: z.coerce.string(),
	}),
) as z.ZodType<GetSupplyOrderItemsResponse>;
