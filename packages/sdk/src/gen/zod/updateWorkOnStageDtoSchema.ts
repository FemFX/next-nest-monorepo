import { z } from 'zod';
import type { UpdateWorkOnStageDto } from '../types/UpdateWorkOnStageDto';

export const updateWorkOnStageDtoSchema = z.object(
	{},
) as z.ZodType<UpdateWorkOnStageDto>;
