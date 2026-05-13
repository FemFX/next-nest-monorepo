import { z } from 'zod';
import { createStageDtoSchema } from '../createStageDtoSchema';
import { stageEntitySchema } from '../stageEntitySchema';

export const createStage200Schema = z.lazy(() => stageEntitySchema);

export const createStageMutationRequestSchema = z.lazy(
	() => createStageDtoSchema,
);

export const createStageMutationResponseSchema = z.lazy(
	() => stageEntitySchema,
);
