import { z } from 'zod';

export const taskSchema = z.object({
	__typename: z.literal('Task').default('Task'),
	id: z.number().int().positive(),
});

export type Task = z.infer<typeof taskSchema>;
