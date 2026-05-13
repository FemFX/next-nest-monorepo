import { z } from 'zod';

export const architecturalProjectMemberSchema = z.object({
	__typename: z
		.literal('ArchitecturalProjectMember')
		.default('ArchitecturalProjectMember'),
});

export type ArchitecturalProjectMember = z.infer<
	typeof architecturalProjectMemberSchema
>;
