import { z } from 'zod';
import type { UpdateProjectIssueDto } from '../types/UpdateProjectIssueDto';
import { projectIssueTypeSchema } from './projectIssueTypeSchema';

export const updateProjectIssueDtoSchema = z.object({
	type: z.lazy(() => projectIssueTypeSchema).optional(),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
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
	dueDate: z
		.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		])
		.optional(),
	projectWorkId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		)
		.optional(),
}) as z.ZodType<UpdateProjectIssueDto>;
