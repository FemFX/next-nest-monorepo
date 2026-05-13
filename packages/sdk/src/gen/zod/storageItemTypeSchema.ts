import { z } from 'zod';
import type { StorageItemType } from '../types/StorageItemType';

export const storageItemTypeSchema = z.enum([
	'file',
	'folder',
]) as z.ZodType<StorageItemType>;
