import { z } from 'zod';
import { archiveAllNotificationsResponseSchema } from '../archiveAllNotificationsResponseSchema';

export const archiveAllNotifications200Schema = z.lazy(
	() => archiveAllNotificationsResponseSchema,
);

export const archiveAllNotificationsMutationResponseSchema = z.lazy(
	() => archiveAllNotificationsResponseSchema,
);
