import { z } from 'zod';
import { counterpartyEntitySchema } from '../counterpartyEntitySchema';
import { createCounterpartyDtoSchema } from '../createCounterpartyDtoSchema';

export const createCounterparty200Schema = z.lazy(
	() => counterpartyEntitySchema,
);

export const createCounterpartyMutationRequestSchema = z.lazy(
	() => createCounterpartyDtoSchema,
);

export const createCounterpartyMutationResponseSchema = z.lazy(
	() => counterpartyEntitySchema,
);
