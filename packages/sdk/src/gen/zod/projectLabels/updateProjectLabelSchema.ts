import { z } from 'zod';
import { projectLabelEntitySchema } from '../projectLabelEntitySchema';
import { updateProjectLabelDtoSchema } from '../updateProjectLabelDtoSchema';

export const updateProjectLabelPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
});

export const updateProjectLabel200Schema = z.lazy(
	() => projectLabelEntitySchema,
);

export const updateProjectLabelMutationRequestSchema = z.lazy(
	() => updateProjectLabelDtoSchema,
);

export const updateProjectLabelMutationResponseSchema = z.lazy(
	() => projectLabelEntitySchema,
);
