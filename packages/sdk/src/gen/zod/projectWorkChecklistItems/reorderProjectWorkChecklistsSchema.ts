import { z } from 'zod';
import { reorderProjectWorkChecklistsBodySchema } from '../reorderProjectWorkChecklistsBodySchema';

export const reorderProjectWorkChecklists200Schema = z.unknown();

export const reorderProjectWorkChecklistsMutationRequestSchema = z.lazy(
	() => reorderProjectWorkChecklistsBodySchema,
);

export const reorderProjectWorkChecklistsMutationResponseSchema = z.unknown();
