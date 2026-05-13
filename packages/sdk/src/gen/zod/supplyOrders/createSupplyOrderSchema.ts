import { z } from 'zod';
import { createSupplyOrderDtoSchema } from '../createSupplyOrderDtoSchema';
import { supplyOrderEntitySchema } from '../supplyOrderEntitySchema';

export const createSupplyOrder200Schema = z.lazy(() => supplyOrderEntitySchema);

export const createSupplyOrderMutationRequestSchema = z
	.lazy(() => createSupplyOrderDtoSchema)
	.and(z.object({ title: z.never() }));

export const createSupplyOrderMutationResponseSchema = z.lazy(
	() => supplyOrderEntitySchema,
);
