import { z } from 'zod';
import { reorderProjectStageChecklistsBodySchema } from '../reorderProjectStageChecklistsBodySchema';

export const reorderProjectStageChecklists200Schema = z.unknown();

export const reorderProjectStageChecklistsMutationRequestSchema = z.lazy(
	() => reorderProjectStageChecklistsBodySchema,
);

export const reorderProjectStageChecklistsMutationResponseSchema = z.unknown();
