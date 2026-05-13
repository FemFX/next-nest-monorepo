import { z } from 'zod';
import type { CreateProjectSpecificationSectionDto } from '../types/CreateProjectSpecificationSectionDto';

export const createProjectSpecificationSectionDtoSchema = z.object({
	value: z.coerce
		.string()
		.describe(
			'\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0441\u0442\u0440\u043E\u043A\u0438',
		),
}) as z.ZodType<CreateProjectSpecificationSectionDto>;
