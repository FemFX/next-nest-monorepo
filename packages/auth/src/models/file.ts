import { z } from 'zod';

export const fileSchema = z.object({
	__typename: z.literal('File').default('File'),
	id: z.number().int().positive(),
});

export type File = z.infer<typeof fileSchema>;
