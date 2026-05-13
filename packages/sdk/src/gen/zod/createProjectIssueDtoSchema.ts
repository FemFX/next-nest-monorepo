import { z } from 'zod';
import type { CreateProjectIssueDto } from '../types/CreateProjectIssueDto';
import { projectIssueTypeSchema } from './projectIssueTypeSchema';

export const createProjectIssueDtoSchema = z.object({
	type: z.lazy(() => projectIssueTypeSchema),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	resolvedAt: z
		.union([
			z.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			]),
			z.null(),
		])
		.optional(),
	revealedAt: z
		.union([
			z.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			]),
			z.null(),
		])
		.optional(),
	dueDate: z.union([
		z.coerce.date(),
		z.coerce.date(),
		z.coerce.date(),
		z.coerce.number(),
	]),
	attachments: z
		.array(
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
		)
		.optional(),
}) as z.ZodType<CreateProjectIssueDto>;
