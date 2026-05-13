import { z } from 'zod';

import { projectWorkChecklistItemSchema } from '../models';

export const projectWorkChecklistItemSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([
		z.literal('ProjectWorkChecklistItem'),
		projectWorkChecklistItemSchema,
	]),
]);

export type ProjectWorkChecklistItemSubject = z.infer<
	typeof projectWorkChecklistItemSubject
>;
