import { z } from 'zod';
import type { UpdateProjectContactDto } from '../types/UpdateProjectContactDto';

export const updateProjectContactDtoSchema = z.object({
	comment: z.union([z.coerce.string(), z.null()]).optional(),
}) as z.ZodType<UpdateProjectContactDto>;
