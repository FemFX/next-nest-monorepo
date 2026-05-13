import { z } from 'zod';
import type { ReorderProjectsBody } from '../types/ReorderProjectsBody';

export const reorderProjectsBodySchema = z.array(
	z.object({
		projectId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		order: z.coerce
			.number()
			.describe(
				'\u041F\u043E\u0440\u044F\u0434\u043A\u043E\u0432\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u0434\u043B\u044F \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438',
			),
	}),
) as z.ZodType<ReorderProjectsBody>;
