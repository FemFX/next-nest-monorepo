import { z } from 'zod';
import { createGanttLinkDtoSchema } from '../createGanttLinkDtoSchema';
import { createGanttLinkResponseSchema } from '../createGanttLinkResponseSchema';

export const createGanttLink200Schema = z.lazy(
	() => createGanttLinkResponseSchema,
);

export const createGanttLinkMutationRequestSchema = z.lazy(
	() => createGanttLinkDtoSchema,
);

export const createGanttLinkMutationResponseSchema = z.lazy(
	() => createGanttLinkResponseSchema,
);
