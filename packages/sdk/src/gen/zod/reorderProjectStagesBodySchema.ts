import { z } from 'zod';
import type { ReorderProjectStagesBody } from '../types/ReorderProjectStagesBody';

export const reorderProjectStagesBodySchema = z.array(
	z.object({
		stageId: z.coerce
			.number()
			.min(1)
			.describe('Id \u044D\u0442\u0430\u043F\u0430'),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
	}),
) as z.ZodType<ReorderProjectStagesBody>;
