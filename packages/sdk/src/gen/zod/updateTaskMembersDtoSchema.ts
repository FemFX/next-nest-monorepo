import { z } from 'zod';
import type { UpdateTaskMembersDto } from '../types/UpdateTaskMembersDto';
import { taskMemberRoleSchema } from './taskMemberRoleSchema';

export const updateTaskMembersDtoSchema = z.object({
	data: z.object({ role: z.lazy(() => taskMemberRoleSchema).optional() }),
	userId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
		),
	taskIds: z
		.array(
			z.coerce
				.number()
				.min(1)
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
				),
		)
		.min(1)
		.describe(
			'\u041C\u0430\u0441\u0441\u0438\u0432 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u043E\u0432 \u0437\u0430\u0434\u0430\u0447',
		),
}) as z.ZodType<UpdateTaskMembersDto>;
