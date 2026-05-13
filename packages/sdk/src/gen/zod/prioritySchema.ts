import { z } from 'zod';
import type { Priority } from '../types/Priority';

export const prioritySchema = z.enum([
	'High',
	'Normal',
	'Low',
]) as z.ZodType<Priority>;
