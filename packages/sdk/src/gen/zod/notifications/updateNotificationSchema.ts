import { z } from 'zod';
import { notificationEntitySchema } from '../notificationEntitySchema';
import { updateNotificationDtoSchema } from '../updateNotificationDtoSchema';

export const updateNotificationPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
});

export const updateNotification200Schema = z.lazy(
	() => notificationEntitySchema,
);

export const updateNotificationMutationRequestSchema = z.lazy(
	() => updateNotificationDtoSchema,
);

export const updateNotificationMutationResponseSchema = z.lazy(
	() => notificationEntitySchema,
);
