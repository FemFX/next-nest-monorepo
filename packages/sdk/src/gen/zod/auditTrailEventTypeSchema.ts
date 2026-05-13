import { z } from 'zod';
import type { AuditTrailEventType } from '../types/AuditTrailEventType';

export const auditTrailEventTypeSchema = z.enum([
	'Created',
	'Removed',
	'Changed',
]) as z.ZodType<AuditTrailEventType>;
