import { z } from 'zod';
import type { DeleteManyFilesDto } from '../types/DeleteManyFilesDto';

export const deleteManyFilesDtoSchema = z.object({
	ids: z.array(
		z.coerce.number().min(1).describe('Id \u0444\u0430\u0439\u043B\u0430'),
	),
}) as z.ZodType<DeleteManyFilesDto>;
