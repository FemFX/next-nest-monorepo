import { z } from 'zod';
import type { ReorderProjectStageChecklistsBody } from '../types/ReorderProjectStageChecklistsBody';

export const reorderProjectStageChecklistsBodySchema = z.array(
	z.object({
		id: z.coerce.number().min(1).describe('Id').optional(),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430')
			.optional(),
	}),
) as z.ZodType<ReorderProjectStageChecklistsBody>;
