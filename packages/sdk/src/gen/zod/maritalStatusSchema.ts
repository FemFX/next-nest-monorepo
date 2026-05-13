import { z } from 'zod';
import type { MaritalStatus } from '../types/MaritalStatus';

export const maritalStatusSchema = z.enum([
	'NotMarried',
	'Married',
	'Undisclosed',
]) as z.ZodType<MaritalStatus>;
