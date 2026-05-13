import { z } from 'zod';
import { reorderProjectStagesBodySchema } from '../reorderProjectStagesBodySchema';
import { reorderProjectStagesResponseSchema } from '../reorderProjectStagesResponseSchema';

export const reorderProjectStages200Schema = z.lazy(
	() => reorderProjectStagesResponseSchema,
);

export const reorderProjectStagesMutationRequestSchema = z.lazy(
	() => reorderProjectStagesBodySchema,
);

export const reorderProjectStagesMutationResponseSchema = z.lazy(
	() => reorderProjectStagesResponseSchema,
);
