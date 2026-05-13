import { z } from 'zod';
import type { PlatformType } from '../types/PlatformType';

export const platformTypeSchema = z.enum([
	'iOS',
	'Android',
	'Browser',
]) as z.ZodType<PlatformType>;
