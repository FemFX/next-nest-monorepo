import { z } from 'zod';
import { resourceOnWorkEntitySchema } from '../resourceOnWorkEntitySchema';
import { updateResourceOnWorkDtoSchema } from '../updateResourceOnWorkDtoSchema';

export const updateWorkResourcePathParamsSchema = z.object({
	resourceId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
	workId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
});

export const updateWorkResource200Schema = z.lazy(
	() => resourceOnWorkEntitySchema,
);

export const updateWorkResourceMutationRequestSchema = z.lazy(
	() => updateResourceOnWorkDtoSchema,
);

export const updateWorkResourceMutationResponseSchema = z.lazy(
	() => resourceOnWorkEntitySchema,
);
