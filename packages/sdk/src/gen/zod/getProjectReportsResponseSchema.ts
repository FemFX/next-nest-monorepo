import { z } from 'zod';
import type { GetProjectReportsResponse } from '../types/GetProjectReportsResponse';
import { userEntitySchema } from './userEntitySchema';

export const getProjectReportsResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		createdAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
			),
		updatedAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
			),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		description: z.union([z.coerce.string(), z.null()]).optional(),
		from: z.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		]),
		to: z.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		]),
		owner: z.union([z.lazy(() => userEntitySchema), z.null()]).optional(),
		projectTitle: z.coerce.string(),
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		projectStageId: z.union([z.coerce.number(), z.null()]).optional(),
		projectWorkId: z.union([z.coerce.number(), z.null()]).optional(),
		projectStageTitle: z.union([z.coerce.string(), z.null()]).optional(),
		projectWorkTitle: z.union([z.coerce.string(), z.null()]).optional(),
	}),
) as z.ZodType<GetProjectReportsResponse>;
