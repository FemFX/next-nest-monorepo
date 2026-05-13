import { z } from 'zod';
import { hasUnreadNotificationsResponseSchema } from '../hasUnreadNotificationsResponseSchema';

export const hasUnreadNotifications200Schema = z.lazy(
	() => hasUnreadNotificationsResponseSchema,
);

export const hasUnreadNotificationsQueryResponseSchema = z.lazy(
	() => hasUnreadNotificationsResponseSchema,
);
