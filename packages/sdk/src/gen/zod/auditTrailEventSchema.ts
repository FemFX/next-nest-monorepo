import { z } from 'zod';
import type { AuditTrailEvent } from '../types/AuditTrailEvent';
import { auditTrailEventTypeSchema } from './auditTrailEventTypeSchema';

export const auditTrailEventSchema = z.object({
	field: z.coerce.string(),
	path: z.array(z.union([z.coerce.string(), z.coerce.number()])),
	eventType: z.lazy(() => auditTrailEventTypeSchema),
	oldValue: z.unknown().optional(),
	newValue: z.unknown().optional(),
}) as z.ZodType<AuditTrailEvent>;
