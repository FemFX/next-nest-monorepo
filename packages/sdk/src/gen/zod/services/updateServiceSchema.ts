import { z } from 'zod';
import { serviceEntitySchema } from '../serviceEntitySchema';
import { updateServiceDtoSchema } from '../updateServiceDtoSchema';

export const updateServicePathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0438\u0441\u0430',
		),
});

export const updateService200Schema = z.lazy(() => serviceEntitySchema);

export const updateServiceMutationRequestSchema = z.lazy(
	() => updateServiceDtoSchema,
);

export const updateServiceMutationResponseSchema = z.lazy(
	() => serviceEntitySchema,
);
