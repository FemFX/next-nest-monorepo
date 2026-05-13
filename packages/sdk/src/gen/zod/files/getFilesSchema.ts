import { z } from 'zod';
import { getFilesResponseSchema } from '../getFilesResponseSchema';

export const getFilesQueryParamsSchema = z
	.object({
		folderId: z.coerce
			.number()
			.min(0)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
	})
	.optional();

export const getFiles200Schema = z.lazy(() => getFilesResponseSchema);

export const getFilesQueryResponseSchema = z.lazy(() => getFilesResponseSchema);
