import { z } from 'zod';
import type { UpdateConfigurationDocumentTemplateDto } from '../types/UpdateConfigurationDocumentTemplateDto';
import { documentTemplateScopeSchema } from './documentTemplateScopeSchema';

export const updateConfigurationDocumentTemplateDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
	scope: z.lazy(() => documentTemplateScopeSchema).optional(),
	isArchived: z
		.boolean()
		.describe(
			'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
		)
		.optional(),
}) as z.ZodType<UpdateConfigurationDocumentTemplateDto>;
