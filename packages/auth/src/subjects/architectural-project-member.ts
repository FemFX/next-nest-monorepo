import { z } from 'zod';

import { architecturalProjectMemberSchema } from '../models';

export const architecturalProjectMemberSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([
		z.literal('ArchitecturalProjectMember'),
		architecturalProjectMemberSchema,
	]),
]);

export type ArchitecturalProjectMemberSubject = z.infer<
	typeof architecturalProjectMemberSubject
>;
