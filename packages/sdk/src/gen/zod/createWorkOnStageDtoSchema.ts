import { z } from 'zod';
import type { CreateWorkOnStageDto } from '../types/CreateWorkOnStageDto';

export const createWorkOnStageDtoSchema = z.object({
	workId: z.coerce
		.number()
		.min(1)
		.describe('Id \u0440\u0430\u0431\u043E\u0442\u044B'),
}) as z.ZodType<CreateWorkOnStageDto>;
