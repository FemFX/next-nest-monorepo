import { z } from 'zod';
import type { DeleteManyTasksDto } from '../types/DeleteManyTasksDto';

export const deleteManyTasksDtoSchema = z.object({
	ids: z.array(
		z.coerce.number().min(1).describe('Id \u0437\u0430\u0434\u0430\u0447'),
	),
}) as z.ZodType<DeleteManyTasksDto>;
