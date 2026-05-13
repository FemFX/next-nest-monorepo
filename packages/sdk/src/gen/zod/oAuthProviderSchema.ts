import { z } from 'zod';
import type { OAuthProvider } from '../types/OAuthProvider';

export const oAuthProviderSchema = z.enum([
	'Yandex',
]) as z.ZodType<OAuthProvider>;
