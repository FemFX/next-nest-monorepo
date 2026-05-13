import { z } from 'zod';
import type { ReorderTaskDto } from '../types/ReorderTaskDto';
import { taskStatusSchema } from './taskStatusSchema';

export const reorderTaskDtoSchema = z.array(
	z.object({
		taskId: z.coerce
			.number()
			.min(1)
			.describe('Id \u0437\u0430\u0434\u0430\u0447\u0438'),
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
		status: z.lazy(() => taskStatusSchema),
	}),
) as z.ZodType<ReorderTaskDto>;
