import { z } from 'zod';
import { configurationDocumentTemplateEntitySchema } from '../configurationDocumentTemplateEntitySchema';
import { updateConfigurationDocumentTemplateDtoSchema } from '../updateConfigurationDocumentTemplateDtoSchema';

export const updateConfigurationDocumentTemplatePathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430',
		),
});

export const updateConfigurationDocumentTemplate200Schema = z.lazy(
	() => configurationDocumentTemplateEntitySchema,
);

export const updateConfigurationDocumentTemplateMutationRequestSchema = z.lazy(
	() => updateConfigurationDocumentTemplateDtoSchema,
);

export const updateConfigurationDocumentTemplateMutationResponseSchema = z.lazy(
	() => configurationDocumentTemplateEntitySchema,
);
