import { z } from 'zod';
import type { CreateTaskMemberDto } from '../types/CreateTaskMemberDto';
import { taskMemberRoleSchema } from './taskMemberRoleSchema';

export const createTaskMemberDtoSchema = z.object({
	role: z.lazy(() => taskMemberRoleSchema),
	userId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
		),
}) as z.ZodType<CreateTaskMemberDto>;
