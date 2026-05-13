import { z } from 'zod';
import type { GetProjectFolderIdResponse } from '../types/GetProjectFolderIdResponse';

export const getProjectFolderIdResponseSchema = z.object({
	folderId: z.coerce.number(),
}) as z.ZodType<GetProjectFolderIdResponse>;
