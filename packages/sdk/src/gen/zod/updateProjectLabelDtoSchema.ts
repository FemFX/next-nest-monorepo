import { z } from 'zod';
import type { UpdateProjectLabelDto } from '../types/UpdateProjectLabelDto';

export const updateProjectLabelDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043C\u0435\u0442\u043A\u0438',
		)
		.optional(),
	color: z.coerce
		.string()
		.regex(/^#([A-Fa-f0-9]{8}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{4}|[A-Fa-f0-9]{3})$/)
		.min(4)
		.max(9)
		.describe(
			'\u0426\u0432\u0435\u0442 \u043C\u0435\u0442\u043A\u0438 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 HEX',
		)
		.optional(),
}) as z.ZodType<UpdateProjectLabelDto>;
