import { z } from 'zod';
import type { SplitPlanPaymentDto } from '../types/SplitPlanPaymentDto';

/**
 * @description Массив значений на которые нужно разбить запрос
 */
export const splitPlanPaymentDtoSchema = z
	.array(z.coerce.number())
	.min(2)
	.describe(
		'\u041C\u0430\u0441\u0441\u0438\u0432 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 \u043D\u0430 \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043D\u0443\u0436\u043D\u043E \u0440\u0430\u0437\u0431\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441',
	) as z.ZodType<SplitPlanPaymentDto>;
