import { z } from 'zod';
import { createProjectLabelDtoSchema } from '../createProjectLabelDtoSchema';
import { projectLabelEntitySchema } from '../projectLabelEntitySchema';

export const createProjectLabel200Schema = z.lazy(
	() => projectLabelEntitySchema,
);

export const createProjectLabelMutationRequestSchema = z.lazy(
	() => createProjectLabelDtoSchema,
);

export const createProjectLabelMutationResponseSchema = z.lazy(
	() => projectLabelEntitySchema,
);
