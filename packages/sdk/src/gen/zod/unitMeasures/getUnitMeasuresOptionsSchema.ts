import { z } from 'zod';
import { optionsItemEntitySchema } from '../optionsItemEntitySchema';

export const getUnitMeasuresOptions200Schema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);

export const getUnitMeasuresOptionsQueryResponseSchema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);
