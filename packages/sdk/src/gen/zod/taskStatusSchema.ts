import { z } from 'zod';
import type { TaskStatus } from '../types/TaskStatus';

export const taskStatusSchema = z.enum([
	'Open',
	'InProgress',
	'Done',
	'Completed',
]) as z.ZodType<TaskStatus>;
