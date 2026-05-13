import { z } from 'zod';
import { bulkUpdateCashFlowDtoSchema } from '../bulkUpdateCashFlowDtoSchema';
import { cashFlowEntitySchema } from '../cashFlowEntitySchema';

export const updateCashFlows200Schema = z.array(
	z.lazy(() => cashFlowEntitySchema),
);

export const updateCashFlowsMutationRequestSchema = z.lazy(
	() => bulkUpdateCashFlowDtoSchema,
);

export const updateCashFlowsMutationResponseSchema = z.array(
	z.lazy(() => cashFlowEntitySchema),
);
