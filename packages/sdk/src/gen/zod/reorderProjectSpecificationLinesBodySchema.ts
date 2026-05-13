import { z } from 'zod';
import type { ReorderProjectSpecificationLinesBody } from '../types/ReorderProjectSpecificationLinesBody';

export const reorderProjectSpecificationLinesBodySchema = z.array(
	z.object({
		lineId: z.coerce.number().min(1).describe('Id').optional(),
		sectionId: z.coerce.number().min(1).describe('Id').optional(),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
	}),
) as z.ZodType<ReorderProjectSpecificationLinesBody>;
