import { z } from 'zod';
import type { CreateStageDto } from '../types/CreateStageDto';

export const createStageDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	description: z.union([z.coerce.string(), z.null()]),
}) as z.ZodType<CreateStageDto>;
