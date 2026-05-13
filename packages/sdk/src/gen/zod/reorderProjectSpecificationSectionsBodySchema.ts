import { z } from 'zod';
import type { ReorderProjectSpecificationSectionsBody } from '../types/ReorderProjectSpecificationSectionsBody';

export const reorderProjectSpecificationSectionsBodySchema = z.array(
	z.object({
		sectionId: z.coerce.number().min(1).describe('Id'),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
	}),
) as z.ZodType<ReorderProjectSpecificationSectionsBody>;
