import { z } from 'zod';
import type { UpdateNotificationDto } from '../types/UpdateNotificationDto';

export const updateNotificationDtoSchema = z.object({
	isRead: z
		.boolean()
		.describe('\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E?')
		.optional(),
	isArchived: z
		.boolean()
		.describe(
			'\u0410\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043E?',
		)
		.optional(),
}) as z.ZodType<UpdateNotificationDto>;
