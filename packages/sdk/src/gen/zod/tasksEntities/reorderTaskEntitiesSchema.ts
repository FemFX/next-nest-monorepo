import { z } from 'zod';
import { reorderTaskDtoSchema } from '../reorderTaskDtoSchema';
import { taskableEntitySchema } from '../taskableEntitySchema';

export const reorderTaskEntitiesPathParamsSchema = z.object({
	entityId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
	entityType: z.lazy(() => taskableEntitySchema),
});

export const reorderTaskEntities200Schema = z.unknown();

export const reorderTaskEntitiesMutationRequestSchema = z.lazy(
	() => reorderTaskDtoSchema,
);

export const reorderTaskEntitiesMutationResponseSchema = z.unknown();
