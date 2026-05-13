import { z } from 'zod';
import type { CreateWorkDto } from '../types/CreateWorkDto';

export const createWorkDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	description: z.union([z.coerce.string(), z.null()]),
	duration: z.coerce
		.number()
		.describe(
			'\u0411\u0430\u0437\u043E\u0432\u0430\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C (\u0434\u043D\u0438)',
		),
	unitPrice: z.coerce
		.number()
		.describe(
			'\u0426\u0435\u043D\u0430 \u0437\u0430 \u0435\u0434\u0438\u043D\u0438\u0446\u0443',
		),
	unitMeasureId: z.coerce
		.number()
		.min(1)
		.describe(
			'Id \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F \u0438\u0437 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430',
		),
}) as z.ZodType<CreateWorkDto>;
