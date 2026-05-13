import { z } from 'zod';
import type { GetProjectAdditionalEventsResponse } from '../types/GetProjectAdditionalEventsResponse';
import { auditTrailEventTypeSchema } from './auditTrailEventTypeSchema';
import { userEntitySchema } from './userEntitySchema';

export const getProjectAdditionalEventsResponseSchema = z.array(
	z.object({
		id: z.coerce.number().min(1).describe('Id'),
		action: z.coerce.string(),
		changes: z.array(
			z.object({
				field: z.coerce.string(),
				path: z.array(z.union([z.coerce.string(), z.coerce.number()])),
				eventType: z.lazy(() => auditTrailEventTypeSchema),
				oldValue: z.unknown().optional(),
				newValue: z.unknown().optional(),
			}),
		),
		user: z.lazy(() => userEntitySchema).optional(),
		createdAt: z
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
) as z.ZodType<GetProjectAdditionalEventsResponse>;
