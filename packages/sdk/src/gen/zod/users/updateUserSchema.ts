import { z } from 'zod';
import { updateUserDtoSchema } from '../updateUserDtoSchema';
import { userEntitySchema } from '../userEntitySchema';

export const updateUserPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
		),
});

export const updateUser200Schema = z.lazy(() => userEntitySchema);

export const updateUserMutationRequestSchema = z.lazy(
	() => updateUserDtoSchema,
);

export const updateUserMutationResponseSchema = z.lazy(() => userEntitySchema);
