import { z } from 'zod';
import { createUnitMeasureDtoSchema } from '../createUnitMeasureDtoSchema';
import { unitMeasureEntitySchema } from '../unitMeasureEntitySchema';

export const createUnitMeasure201Schema = z.lazy(() => unitMeasureEntitySchema);

export const createUnitMeasureMutationRequestSchema = z.lazy(
	() => createUnitMeasureDtoSchema,
);

export const createUnitMeasureMutationResponseSchema = z.lazy(
	() => unitMeasureEntitySchema,
);
