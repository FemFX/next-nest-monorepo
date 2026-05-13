import { z } from 'zod';

export const projectProblemSchema = z.object({
	__typename: z.literal('ProjectProblem').default('ProjectProblem'),
	id: z.number().int().positive(),
});

export type ProjectProblem = z.infer<typeof projectProblemSchema>;
