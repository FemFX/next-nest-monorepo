import { z } from 'zod';
import type { UpdateCounterpartyDto } from '../types/UpdateCounterpartyDto';
import { counterpartyCategorySchema } from './counterpartyCategorySchema';
import { counterpartyTypeSchema } from './counterpartyTypeSchema';

export const updateCounterpartyDtoSchema = z.object({
	type: z.lazy(() => counterpartyTypeSchema).optional(),
	categories: z
		.array(z.lazy(() => counterpartyCategorySchema))
		.describe(
			'\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442\u0430',
		)
		.optional(),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442\u0430',
		)
		.optional(),
	inn: z.union([z.coerce.string(), z.null()]).optional(),
	notes: z.union([z.coerce.string(), z.null()]).optional(),
	fullName: z.union([z.coerce.string(), z.null()]).optional(),
	shortName: z.union([z.coerce.string(), z.null()]).optional(),
	kpp: z.union([z.coerce.string(), z.null()]).optional(),
	ogrn: z.union([z.coerce.string(), z.null()]).optional(),
	okpo: z.union([z.coerce.string(), z.null()]).optional(),
	name: z.union([z.coerce.string(), z.null()]).optional(),
	surname: z.union([z.coerce.string(), z.null()]).optional(),
	patronymic: z.union([z.coerce.string(), z.null()]).optional(),
	passportSeries: z.union([z.coerce.string(), z.null()]).optional(),
	passportNumber: z.union([z.coerce.string(), z.null()]).optional(),
	passportIssueDate: z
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
	passportIssuedBy: z.union([z.coerce.string(), z.null()]).optional(),
	passportDepartmentCode: z.union([z.coerce.string(), z.null()]).optional(),
	email: z.union([z.coerce.string(), z.null()]).optional(),
	phone: z.union([z.coerce.string(), z.null()]).optional(),
	website: z.union([z.coerce.string(), z.null()]).optional(),
	legalAddress: z.union([z.coerce.string(), z.null()]).optional(),
	postalAddress: z.union([z.coerce.string(), z.null()]).optional(),
	actualAddress: z.union([z.coerce.string(), z.null()]).optional(),
	isArchived: z
		.boolean()
		.describe(
			'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D \u043B\u0438 \u044D\u0442\u043E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442',
		)
		.optional(),
}) as z.ZodType<UpdateCounterpartyDto>;
