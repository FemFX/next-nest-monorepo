import { z } from 'zod';
import { getNotificationsResponseSchema } from '../getNotificationsResponseSchema';

export const getNotifications200Schema = z.lazy(
	() => getNotificationsResponseSchema,
);

export const getNotificationsQueryResponseSchema = z.lazy(
	() => getNotificationsResponseSchema,
);
