import { z } from 'zod';
import type { ReorderArchitecturalProjectsBody } from '../types/ReorderArchitecturalProjectsBody';

export const reorderArchitecturalProjectsBodySchema = z.array(
	z.object({
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
	}),
) as z.ZodType<ReorderArchitecturalProjectsBody>;
