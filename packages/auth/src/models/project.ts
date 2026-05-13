import { z } from 'zod';

enum ProjectStatus {
	Draft = 'Draft',
	InProgress = 'InProgress',
	Cancelled = 'Cancelled',
	OnHold = 'OnHold',
	Done = 'Done',
	Completed = 'Completed',
}

export const projectSchema = z.object({
	__typename: z.literal('Project').default('Project'),
	id: z.number().int().positive(),
	status: z.nativeEnum(ProjectStatus),
});

export type Project = z.infer<typeof projectSchema>;
