import { z } from 'zod';
import type { UpdateArchitecturalProjectDto } from '../types/UpdateArchitecturalProjectDto';
import { architecturalProjectStatusSchema } from './architecturalProjectStatusSchema';
import { prioritySchema } from './prioritySchema';

export const updateArchitecturalProjectDtoSchema = z.object({
	coverId: z
		.union([z.coerce.string(), z.null()])
		.describe('Id \u043E\u0431\u043B\u043E\u0436\u043A\u0438')
		.optional(),
	priority: z.lazy(() => prioritySchema).optional(),
	status: z.lazy(() => architecturalProjectStatusSchema).optional(),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe(
			'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
		)
		.optional(),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	notes: z.union([z.coerce.string(), z.null()]).optional(),
	deadline: z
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
	clientId: z.union([z.coerce.number(), z.null()]).optional(),
	isArchived: z
		.boolean()
		.describe(
			'\u0417\u0430\u043F\u0438\u0441\u044C \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0430?',
		)
		.optional(),
	contractAmount: z.coerce
		.number()
		.describe(
			'\u0421\u0443\u043C\u043C\u0430 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430',
		)
		.optional(),
	contractDuration: z.coerce
		.number()
		.describe(
			'\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430',
		)
		.optional(),
	contractNumber: z.union([z.coerce.string(), z.null()]).optional(),
	contractSignedDate: z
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
	contractDeadline: z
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
	requirements: z.coerce
		.string()
		.max(5000)
		.describe(
			'\u0422\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u0437\u0430\u043A\u0430\u0437\u0447\u0438\u043A\u0430',
		)
		.optional(),
	specification: z.coerce
		.string()
		.max(5000)
		.describe(
			'\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438',
		)
		.optional(),
	isContractSigned: z.boolean().default(false).optional(),
	companyId: z.union([z.coerce.number(), z.null()]).optional(),
}) as z.ZodType<UpdateArchitecturalProjectDto>;
