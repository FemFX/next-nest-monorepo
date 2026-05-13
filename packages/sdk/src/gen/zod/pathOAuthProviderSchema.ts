import { z } from 'zod';
import type { PathOAuthProvider } from '../types/PathOAuthProvider';

export const pathOAuthProviderSchema = z.enum([
	'yandex',
]) as z.ZodType<PathOAuthProvider>;
