import { z } from 'zod';
import type { CreateResourceOnWorkDto } from '../types/CreateResourceOnWorkDto';

export const createResourceOnWorkDtoSchema = z.object({
	volume: z.coerce
		.number()
		.min(0)
		.describe(
			'\u041E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u0437\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u0432 \u0440\u0430\u043C\u043A\u0430\u0445 \u044D\u0442\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B',
		)
		.optional(),
	volumeFrozen: z.boolean().optional(),
	resourceId: z.coerce
		.number()
		.min(1)
		.describe('Id \u0440\u0435\u0441\u0443\u0440\u0441\u0430'),
}) as z.ZodType<CreateResourceOnWorkDto>;
