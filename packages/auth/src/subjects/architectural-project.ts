import { z } from 'zod';

import { architecturalProjectSchema } from '../models';

export const architecturalProjectSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ArchitecturalProject'), architecturalProjectSchema]),
]);

export type ArchitecturalProjectSubject = z.infer<
	typeof architecturalProjectSubject
>;
