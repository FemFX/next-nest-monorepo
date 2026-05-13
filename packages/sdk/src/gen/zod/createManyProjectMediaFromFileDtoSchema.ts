import { z } from 'zod';
import type { CreateManyProjectMediaFromFileDto } from '../types/CreateManyProjectMediaFromFileDto';

export const createManyProjectMediaFromFileDtoSchema = z.object({
	ids: z.array(
		z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
	),
	data: z.object({
		stageId: z.union([z.coerce.number(), z.null()]).optional(),
		workId: z.union([z.coerce.number(), z.null()]).optional(),
		reportId: z.union([z.coerce.number(), z.null()]).optional(),
	}),
}) as z.ZodType<CreateManyProjectMediaFromFileDto>;
