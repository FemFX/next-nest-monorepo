import { z } from 'zod';
import type { RejectTaskDto } from '../types/RejectTaskDto';

export const rejectTaskDtoSchema = z.object({
	rejectReason: z.coerce.string(),
}) as z.ZodType<RejectTaskDto>;
