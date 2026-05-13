import { z } from 'zod';

export const uploadFile200Schema = z.unknown();

export const uploadFileMutationRequestSchema = z.object({
	file: z
		.string()
		.describe(
			'\u0424\u0430\u0439\u043B \u0434\u043B\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 binary',
		),
});

export const uploadFileMutationResponseSchema = z.unknown();
