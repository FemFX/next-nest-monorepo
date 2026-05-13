import { z } from 'zod';
import type { DeleteGanttLinkResponse } from '../types/DeleteGanttLinkResponse';

export const deleteGanttLinkResponseSchema = z.object({
	action: z.coerce.string(),
}) as z.ZodType<DeleteGanttLinkResponse>;
