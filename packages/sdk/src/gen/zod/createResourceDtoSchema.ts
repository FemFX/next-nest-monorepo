import { z } from 'zod';
import type { CreateResourceDto } from '../types/CreateResourceDto';
import { resourceTypeSchema } from './resourceTypeSchema';

export const createResourceDtoSchema = z.object({
	type: z.lazy(() => resourceTypeSchema),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	description: z.union([z.coerce.string(), z.null()]),
	url: z.union([z.coerce.string(), z.null()]),
	unitPrice: z.coerce
		.number()
		.describe(
			'\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
		),
	isInteger: z
		.boolean()
		.describe(
			'\u0424\u043B\u0430\u0433 \u0440\u0435\u0441\u0443\u0440\u0441\u0430 \u0441 \u0446\u0435\u043B\u043E\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u043C \u043E\u0431\u044A\u0435\u043C\u043E\u043C',
		),
	unitMeasureId: z.coerce
		.number()
		.min(1)
		.describe(
			'Id \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F \u0438\u0437 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430',
		),
}) as z.ZodType<CreateResourceDto>;
