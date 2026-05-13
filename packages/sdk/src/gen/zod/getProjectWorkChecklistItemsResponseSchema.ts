import { z } from 'zod';
import type { GetProjectWorkChecklistItemsResponse } from '../types/GetProjectWorkChecklistItemsResponse';

export const getProjectWorkChecklistItemsResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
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
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		isChecked: z
			.boolean()
			.describe('\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E?'),
		workId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u044B \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		order: z.coerce
			.number()
			.min(0)
			.describe(
				'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438',
			),
	}),
) as z.ZodType<GetProjectWorkChecklistItemsResponse>;
