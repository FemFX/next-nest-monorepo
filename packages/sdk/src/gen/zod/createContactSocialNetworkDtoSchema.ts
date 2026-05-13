import { z } from 'zod';
import type { CreateContactSocialNetworkDto } from '../types/CreateContactSocialNetworkDto';
import { socialNetworkSchema } from './socialNetworkSchema';

export const createContactSocialNetworkDtoSchema = z.object({
	platform: z.lazy(() => socialNetworkSchema),
	username: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041B\u043E\u0433\u0438\u043D'),
}) as z.ZodType<CreateContactSocialNetworkDto>;
