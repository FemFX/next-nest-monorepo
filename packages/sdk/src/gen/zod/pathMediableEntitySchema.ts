import { z } from 'zod';
import type { PathMediableEntity } from '../types/PathMediableEntity';

export const pathMediableEntitySchema = z.enum([
	'stages',
	'works',
	'reports',
]) as z.ZodType<PathMediableEntity>;
