import { z } from 'zod';

export const revokeSessionPathParamsSchema = z.object({
	id: z.coerce.string(),
});

export const revokeSession200Schema = z.unknown();

export const revokeSessionMutationResponseSchema = z.unknown();
