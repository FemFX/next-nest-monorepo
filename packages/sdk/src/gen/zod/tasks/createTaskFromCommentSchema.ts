import { z } from 'zod';
import { createTaskDtoSchema } from '../createTaskDtoSchema';
import { taskEntitySchema } from '../taskEntitySchema';

export const createTaskFromCommentPathParamsSchema = z.object({
	commentId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
});

export const createTaskFromComment200Schema = z.lazy(() => taskEntitySchema);

export const createTaskFromCommentMutationRequestSchema = z.lazy(
	() => createTaskDtoSchema,
);

export const createTaskFromCommentMutationResponseSchema = z.lazy(
	() => taskEntitySchema,
);
