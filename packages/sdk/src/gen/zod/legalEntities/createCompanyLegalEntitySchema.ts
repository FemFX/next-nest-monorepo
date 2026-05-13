import { z } from 'zod';
import { companyLegalEntitySchema } from '../companyLegalEntitySchema';
import { createCompanyLegalEntityDtoSchema } from '../createCompanyLegalEntityDtoSchema';

export const createCompanyLegalEntity201Schema = z.lazy(
	() => companyLegalEntitySchema,
);

export const createCompanyLegalEntityMutationRequestSchema = z.lazy(
	() => createCompanyLegalEntityDtoSchema,
);

export const createCompanyLegalEntityMutationResponseSchema = z.lazy(
	() => companyLegalEntitySchema,
);
