import { z } from 'zod';
import type { ProjectStatus } from '../types/ProjectStatus';

export const projectStatusSchema = z.enum([
	'Draft',
	'InProgress',
	'Cancelled',
	'OnHold',
	'Done',
	'Completed',
]) as z.ZodType<ProjectStatus>;
