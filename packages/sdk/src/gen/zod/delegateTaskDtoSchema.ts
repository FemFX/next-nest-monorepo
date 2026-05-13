import { z } from 'zod';
import type { DelegateTaskDto } from '../types/DelegateTaskDto';

export const delegateTaskDtoSchema = z.object({
	userId: z.coerce
		.number()
		.min(1)
		.describe(
			'Id \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
		),
}) as z.ZodType<DelegateTaskDto>;
