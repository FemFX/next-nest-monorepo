import { z } from 'zod';
import { createProjectDocumentationFileDtoSchema } from '../createProjectDocumentationFileDtoSchema';
import { projectDocumentationFileEntitySchema } from '../projectDocumentationFileEntitySchema';

export const createProjectDocumentationFilePathParamsSchema = z.object({
	projectId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
});

export const createProjectDocumentationFile200Schema = z.lazy(
	() => projectDocumentationFileEntitySchema,
);

export const createProjectDocumentationFileMutationRequestSchema = z.lazy(
	() => createProjectDocumentationFileDtoSchema,
);

export const createProjectDocumentationFileMutationResponseSchema = z.lazy(
	() => projectDocumentationFileEntitySchema,
);
