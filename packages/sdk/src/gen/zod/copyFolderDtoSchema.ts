import { z } from 'zod';
import type { CopyFolderDto } from '../types/CopyFolderDto';

export const copyFolderDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	destinationId: z.coerce
		.number()
		.min(0)
		.describe(
			'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043A\u043E\u043F\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0442\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u0430\u043F\u043A\u0430',
		),
	allowedFileTypes: z
		.array(z.coerce.string())
		.describe(
			'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043D\u044B\u0435 \u0442\u0438\u043F\u044B \u0444\u0430\u0439\u043B\u043E\u0432',
		)
		.optional(),
	canCreateFolders: z
		.boolean()
		.describe(
			'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043F\u0430\u043F\u043E\u043A?',
		)
		.optional(),
	canCreateFiles: z
		.boolean()
		.describe(
			'\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u043E\u0432?',
		)
		.optional(),
}) as z.ZodType<CopyFolderDto>;
