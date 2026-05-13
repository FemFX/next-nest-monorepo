import { z } from 'zod';

export const architecturalProjectSchema = z.object({
	__typename: z.literal('ArchitecturalProject').default('ArchitecturalProject'),
	id: z.number().int().positive(),
});

export type ArchitecturalProject = z.infer<typeof architecturalProjectSchema>;
