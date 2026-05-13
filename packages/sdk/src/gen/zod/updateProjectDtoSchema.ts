import { z } from 'zod';
import type { UpdateProjectDto } from '../types/UpdateProjectDto';
import { prioritySchema } from './prioritySchema';
import { projectStatusSchema } from './projectStatusSchema';

export const updateProjectDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
		.optional(),
	order: z.coerce
		.number()
		.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430')
		.optional(),
	coverId: z
		.union([z.coerce.string(), z.null()])
		.describe('\u041E\u0431\u043B\u043E\u0436\u043A\u0430')
		.optional(),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	notes: z.union([z.coerce.string(), z.null()]).optional(),
	address: z.coerce
		.string()
		.describe('\u0410\u0434\u0440\u0435\u0441')
		.optional(),
	cadastralNumber: z.coerce
		.string()
		.describe(
			'\u041A\u0430\u0434\u0430\u0441\u0442\u0440\u043E\u0432\u044B\u0439 \u043D\u043E\u043C\u0435\u0440',
		)
		.optional(),
	contractAmount: z.coerce
		.number()
		.min(0)
		.describe(
			'\u0421\u0443\u043C\u043C\u0430 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430',
		)
		.optional(),
	contractDuration: z.coerce
		.number()
		.min(0)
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
		.describe(
			'\u0414\u0430\u0442\u0430 \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u0438\u044F \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430',
		)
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
		.describe(
			'\u041A\u0440\u0430\u0439\u043D\u0438\u0439 \u0441\u0440\u043E\u043A \u043F\u043E \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0443',
		)
		.optional(),
	isContractSigned: z.boolean().default(false).optional(),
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
		.describe(
			'\u041A\u0440\u0430\u0439\u043D\u0438\u0439 \u0441\u0440\u043E\u043A',
		)
		.optional(),
	distanceFromMKAD: z.coerce
		.number()
		.min(0)
		.describe(
			'\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043E\u0442 \u041C\u041A\u0410\u0414',
		)
		.optional(),
	latitude: z.coerce
		.number()
		.min(0)
		.describe('\u0428\u0438\u0440\u043E\u0442\u0430')
		.optional(),
	longitude: z.coerce
		.number()
		.min(0)
		.describe('\u0414\u043E\u043B\u0433\u043E\u0442\u0430')
		.optional(),
	priority: z.lazy(() => prioritySchema).optional(),
	status: z.lazy(() => projectStatusSchema).optional(),
	clientId: z.union([z.coerce.number(), z.null()]).optional(),
	companyId: z.union([z.coerce.number(), z.null()]).optional(),
	isArchived: z
		.boolean()
		.describe(
			'\u0410\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D?',
		)
		.optional(),
}) as z.ZodType<UpdateProjectDto>;
