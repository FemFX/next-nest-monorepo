import { z } from 'zod';
import type { UpdateProjectStageDto } from '../types/UpdateProjectStageDto';

export const updateProjectStageDtoSchema = z.object({
	description: z.union([z.coerce.string(), z.null()]).optional(),
	isCanceled: z.boolean().default(false).optional(),
}) as z.ZodType<UpdateProjectStageDto>;
