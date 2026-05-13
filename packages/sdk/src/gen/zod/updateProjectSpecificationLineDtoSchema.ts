import { z } from 'zod';
import type { UpdateProjectSpecificationLineDto } from '../types/UpdateProjectSpecificationLineDto';

export const updateProjectSpecificationLineDtoSchema = z.object({
	value: z.coerce
		.string()
		.describe(
			'\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0441\u0442\u0440\u043E\u043A\u0438',
		)
		.optional(),
	order: z.coerce
		.number()
		.min(0)
		.describe(
			'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438',
		)
		.optional(),
}) as z.ZodType<UpdateProjectSpecificationLineDto>;
