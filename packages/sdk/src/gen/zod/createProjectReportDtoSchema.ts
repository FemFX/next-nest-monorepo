import { z } from 'zod';
import type { CreateProjectReportDto } from '../types/CreateProjectReportDto';

export const createProjectReportDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	to: z.union([
		z.coerce.date(),
		z.coerce.date(),
		z.coerce.date(),
		z.coerce.number(),
	]),
	from: z.union([
		z.coerce.date(),
		z.coerce.date(),
		z.coerce.date(),
		z.coerce.number(),
	]),
	projectStageId: z.union([z.coerce.number(), z.null()]).optional(),
	projectWorkId: z.union([z.coerce.number(), z.null()]).optional(),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	attachments: z.array(
		z.object({
			title: z.coerce
				.string()
				.min(1)
				.max(255)
				.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
			objectId: z.coerce
				.string()
				.describe(
					'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435',
				),
		}),
	),
}) as z.ZodType<CreateProjectReportDto>;
