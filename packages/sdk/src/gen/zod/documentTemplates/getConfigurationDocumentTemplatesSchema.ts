import { z } from 'zod';
import { configurationDocumentTemplateEntitySchema } from '../configurationDocumentTemplateEntitySchema';

export const getConfigurationDocumentTemplates200Schema = z.array(
	z.lazy(() => configurationDocumentTemplateEntitySchema),
);

export const getConfigurationDocumentTemplatesQueryResponseSchema = z.array(
	z.lazy(() => configurationDocumentTemplateEntitySchema),
);
