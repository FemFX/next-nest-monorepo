import { z } from 'zod';

export const reorderStorageItems201Schema = z.array(z.object({}));

export const reorderStorageItemsMutationRequestSchema = z.array(
	z.coerce.string(),
);

export const reorderStorageItemsMutationResponseSchema = z.array(z.object({}));
