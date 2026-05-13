import { z } from 'zod';
import type { CreateGanttLinkResponse } from '../types/CreateGanttLinkResponse';

export const createGanttLinkResponseSchema = z.object({
	tid: z.coerce.string(),
	action: z.coerce.string(),
}) as z.ZodType<CreateGanttLinkResponse>;
