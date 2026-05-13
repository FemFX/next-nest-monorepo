import { z } from 'zod';
import type { CreateTasksEntityResponse } from '../types/CreateTasksEntityResponse';
import { taskableEntitySchema } from './taskableEntitySchema';

export const createTasksEntityResponseSchema = z.array(
	z.object({
		taskId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0432\u044F\u0437\u0438 \u0437\u0430\u0434\u0430\u0447\u0438 \u0438 \u0441\u0443\u0449\u043D\u043E\u0441\u0442\u0438',
			),
		entityType: z.lazy(() => taskableEntitySchema),
		entityId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0439 \u0441\u0443\u0449\u043D\u043E\u0441\u0442\u0438',
			),
		entityTitle: z.coerce
			.string()
			.describe(
				'\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0439 \u0441\u0443\u0449\u043D\u043E\u0441\u0442\u0438',
			),
		order: z.coerce
			.number()
			.describe(
				'\u041F\u043E\u0440\u044F\u0434\u043A\u043E\u0432\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u0441\u0432\u044F\u0437\u0438',
			),
	}),
) as z.ZodType<CreateTasksEntityResponse>;
