import { z } from 'zod';
import { configurationDocumentTemplateEntitySchema } from '../configurationDocumentTemplateEntitySchema';
import { createConfigurationDocumentTemplateDtoSchema } from '../createConfigurationDocumentTemplateDtoSchema';

export const createConfigurationDocumentTemplate201Schema = z.lazy(
	() => configurationDocumentTemplateEntitySchema,
);

export const createConfigurationDocumentTemplateMutationRequestSchema = z.lazy(
	() => createConfigurationDocumentTemplateDtoSchema,
);

export const createConfigurationDocumentTemplateMutationResponseSchema = z.lazy(
	() => configurationDocumentTemplateEntitySchema,
);
