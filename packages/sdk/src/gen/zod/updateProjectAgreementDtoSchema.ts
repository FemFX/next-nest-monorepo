import { z } from 'zod';
import type { UpdateProjectAgreementDto } from '../types/UpdateProjectAgreementDto';

export const updateProjectAgreementDtoSchema = z.object({
	number: z.coerce
		.string()
		.min(1)
		.describe(
			'\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
		)
		.optional(),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe(
			'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
		)
		.optional(),
	documentText: z.coerce
		.string()
		.min(1)
		.describe(
			'\u0422\u0435\u043A\u0441\u0442 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430',
		)
		.optional(),
	durationChange: z.coerce
		.number()
		.describe(
			'\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0441\u0440\u043E\u043A\u0430 \u0432 \u0434\u043D\u044F\u0445',
		)
		.optional(),
	amountChange: z.coerce
		.number()
		.describe(
			'\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0441\u0443\u043C\u043C\u044B',
		)
		.optional(),
	signedDate: z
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
	isSigned: z.boolean().default(false).optional(),
}) as z.ZodType<UpdateProjectAgreementDto>;
