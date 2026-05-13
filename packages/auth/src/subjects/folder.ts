import { z } from 'zod';

import { folderSchema } from '../models';

export const folderSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('Folder'), folderSchema]),
]);

export type FolderSubject = z.infer<typeof folderSubject>;
