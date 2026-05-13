import { z } from 'zod';
import type { UpdateWorkActDto } from '../types/UpdateWorkActDto';
import { workActStatusSchema } from './workActStatusSchema';

export const updateWorkActDtoSchema = z.object({
	comment: z.union([z.coerce.string(), z.null()]).optional(),
	status: z.lazy(() => workActStatusSchema).optional(),
	date: z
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
	subcontractorId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		)
		.optional(),
}) as z.ZodType<UpdateWorkActDto>;
