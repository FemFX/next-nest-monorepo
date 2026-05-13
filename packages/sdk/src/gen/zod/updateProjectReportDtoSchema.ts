import { z } from 'zod';
import type { UpdateProjectReportDto } from '../types/UpdateProjectReportDto';

export const updateProjectReportDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
	to: z
		.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		])
		.optional(),
	from: z
		.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		])
		.optional(),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	projectStageId: z.union([z.coerce.number(), z.null()]).optional(),
	projectWorkId: z.union([z.coerce.number(), z.null()]).optional(),
}) as z.ZodType<UpdateProjectReportDto>;
