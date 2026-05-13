import { z } from 'zod';

export const projectMemberSchema = z.object({
	__typename: z.literal('ProjectMember').default('ProjectMember'),
});

export type ProjectMember = z.infer<typeof projectMemberSchema>;
