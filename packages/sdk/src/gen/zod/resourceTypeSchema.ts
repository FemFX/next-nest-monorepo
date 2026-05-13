import { z } from 'zod';
import type { ResourceType } from '../types/ResourceType';

export const resourceTypeSchema = z.enum([
	'Material',
	'Overhead',
	'Mechanisms',
]) as z.ZodType<ResourceType>;
