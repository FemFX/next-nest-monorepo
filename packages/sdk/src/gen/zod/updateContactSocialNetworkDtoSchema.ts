import { z } from 'zod';
import type { UpdateContactSocialNetworkDto } from '../types/UpdateContactSocialNetworkDto';
import { socialNetworkSchema } from './socialNetworkSchema';

export const updateContactSocialNetworkDtoSchema = z.object({
	platform: z.lazy(() => socialNetworkSchema).optional(),
	username: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041B\u043E\u0433\u0438\u043D')
		.optional(),
}) as z.ZodType<UpdateContactSocialNetworkDto>;
