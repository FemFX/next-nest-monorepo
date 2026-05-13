import { z } from 'zod';
import { cashFlowEntitySchema } from '../cashFlowEntitySchema';
import { createCashFlowDtoSchema } from '../createCashFlowDtoSchema';

export const createCashFlow201Schema = z.lazy(() => cashFlowEntitySchema);

export const createCashFlowMutationRequestSchema = z.lazy(
	() => createCashFlowDtoSchema,
);

export const createCashFlowMutationResponseSchema = z.lazy(
	() => cashFlowEntitySchema,
);
