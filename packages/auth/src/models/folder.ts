import { z } from 'zod';

export const folderSchema = z.object({
	__typename: z.literal('Folder').default('Folder'),
	id: z.number().int().positive(),
});

export type Folder = z.infer<typeof folderSchema>;
