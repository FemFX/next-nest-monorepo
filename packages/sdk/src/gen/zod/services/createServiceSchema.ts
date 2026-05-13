import { z } from 'zod';
import { createServiceDtoSchema } from '../createServiceDtoSchema';
import { serviceEntitySchema } from '../serviceEntitySchema';

export const createService201Schema = z.lazy(() => serviceEntitySchema);

export const createServiceMutationRequestSchema = z.lazy(
	() => createServiceDtoSchema,
);

export const createServiceMutationResponseSchema = z.lazy(
	() => serviceEntitySchema,
);
