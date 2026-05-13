import { z } from 'zod';
import { unitMeasureEntitySchema } from '../unitMeasureEntitySchema';
import { updateUnitMeasureDtoSchema } from '../updateUnitMeasureDtoSchema';

export const updateUnitMeasurePathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F',
		),
});

export const updateUnitMeasure200Schema = z.lazy(() => unitMeasureEntitySchema);

export const updateUnitMeasureMutationRequestSchema = z.lazy(
	() => updateUnitMeasureDtoSchema,
);

export const updateUnitMeasureMutationResponseSchema = z.lazy(
	() => unitMeasureEntitySchema,
);
