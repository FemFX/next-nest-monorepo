import { z } from 'zod';
import { createSupplyRequestDtoSchema } from '../createSupplyRequestDtoSchema';
import { supplyRequestEntitySchema } from '../supplyRequestEntitySchema';

export const createSupplyRequest200Schema = z.lazy(
	() => supplyRequestEntitySchema,
);

export const createSupplyRequestMutationRequestSchema = z.lazy(
	() => createSupplyRequestDtoSchema,
);

export const createSupplyRequestMutationResponseSchema = z.lazy(
	() => supplyRequestEntitySchema,
);
