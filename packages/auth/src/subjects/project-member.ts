import { z } from 'zod';

import { projectMemberSchema } from '../models';

export const projectMemberSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ProjectMember'), projectMemberSchema]),
]);

export type ProjectMemberSubject = z.infer<typeof projectMemberSubject>;
