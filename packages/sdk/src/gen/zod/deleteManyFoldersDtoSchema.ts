import { z } from 'zod';
import type { DeleteManyFoldersDto } from '../types/DeleteManyFoldersDto';

export const deleteManyFoldersDtoSchema = z.object({
	ids: z.array(
		z.coerce.number().min(1).describe('Id \u043F\u0430\u043F\u043A\u0438'),
	),
}) as z.ZodType<DeleteManyFoldersDto>;
