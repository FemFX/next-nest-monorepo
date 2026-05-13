import { z } from 'zod';
import type { CreateProjectMediaFromFileDto } from '../types/CreateProjectMediaFromFileDto';

export const createProjectMediaFromFileDtoSchema = z.object({
	stageId: z.union([z.coerce.number(), z.null()]).optional(),
	workId: z.union([z.coerce.number(), z.null()]).optional(),
	reportId: z.union([z.coerce.number(), z.null()]).optional(),
}) as z.ZodType<CreateProjectMediaFromFileDto>;
