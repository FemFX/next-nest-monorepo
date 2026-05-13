import { z } from 'zod';
import type { Gender } from '../types/Gender';

export const genderSchema = z.enum([
	'Male',
	'Female',
	'Ambiguous',
]) as z.ZodType<Gender>;
