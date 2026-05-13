import { z } from 'zod';
import type { UpdateGanttWorkResponse } from '../types/UpdateGanttWorkResponse';

export const updateGanttWorkResponseSchema = z.object({
	action: z.coerce.string(),
}) as z.ZodType<UpdateGanttWorkResponse>;
