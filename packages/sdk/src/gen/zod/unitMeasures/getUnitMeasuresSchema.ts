import { z } from 'zod';
import { unitMeasureEntitySchema } from '../unitMeasureEntitySchema';

export const getUnitMeasures200Schema = z.array(
	z.lazy(() => unitMeasureEntitySchema),
);

export const getUnitMeasuresQueryResponseSchema = z.array(
	z.lazy(() => unitMeasureEntitySchema),
);
