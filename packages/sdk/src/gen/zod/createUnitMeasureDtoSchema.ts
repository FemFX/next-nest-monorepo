import { z } from 'zod';
import type { CreateUnitMeasureDto } from '../types/CreateUnitMeasureDto';

export const createUnitMeasureDtoSchema = z.object({
	title: z.coerce
		.string()
		.min(1)
		.max(50)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	alias: z.coerce
		.string()
		.min(1)
		.max(50)
		.describe(
			'\u041A\u0440\u0430\u0442\u043A\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
		),
}) as z.ZodType<CreateUnitMeasureDto>;
