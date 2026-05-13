import { z } from 'zod';
import type { MediableEntity } from '../types/MediableEntity';

export const mediableEntitySchema = z.enum([
	'stage',
	'work',
	'report',
]) as z.ZodType<MediableEntity>;
