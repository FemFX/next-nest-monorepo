import { z } from 'zod';
import type { ArchiveAllNotificationsResponse } from '../types/ArchiveAllNotificationsResponse';

export const archiveAllNotificationsResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		title: z.coerce
			.string()
			.describe('\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A'),
		content: z.coerce
			.string()
			.describe('\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435'),
		isRead: z
			.boolean()
			.describe('\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E?'),
		isArchived: z
			.boolean()
			.describe(
				'\u0410\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043E?',
			),
		date: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
			),
	}),
) as z.ZodType<ArchiveAllNotificationsResponse>;
