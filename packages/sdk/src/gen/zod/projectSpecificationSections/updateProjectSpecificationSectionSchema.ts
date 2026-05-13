import { z } from 'zod';
import { projectSpecificationSectionEntitySchema } from '../projectSpecificationSectionEntitySchema';
import { updateProjectSpecificationSectionDtoSchema } from '../updateProjectSpecificationSectionDtoSchema';

export const updateProjectSpecificationSectionPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
});

export const updateProjectSpecificationSection200Schema = z.lazy(
	() => projectSpecificationSectionEntitySchema,
);

export const updateProjectSpecificationSectionMutationRequestSchema = z.lazy(
	() => updateProjectSpecificationSectionDtoSchema,
);

export const updateProjectSpecificationSectionMutationResponseSchema = z.lazy(
	() => projectSpecificationSectionEntitySchema,
);
