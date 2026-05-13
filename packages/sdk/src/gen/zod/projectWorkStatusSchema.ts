import { z } from 'zod';
import type { ProjectWorkStatus } from '../types/ProjectWorkStatus';

export const projectWorkStatusSchema = z.enum([
	'Open',
	'InProgress',
	'Done',
	'Completed',
]) as z.ZodType<ProjectWorkStatus>;
