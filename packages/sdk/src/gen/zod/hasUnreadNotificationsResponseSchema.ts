import { z } from 'zod';
import type { HasUnreadNotificationsResponse } from '../types/HasUnreadNotificationsResponse';

export const hasUnreadNotificationsResponseSchema = z.object({
	hasUnread: z.boolean(),
}) as z.ZodType<HasUnreadNotificationsResponse>;
