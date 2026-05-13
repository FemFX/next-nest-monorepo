import { z } from 'zod';
import type { WorkActStatus } from '../types/WorkActStatus';

export const workActStatusSchema = z.enum([
	'Open',
	'InProgress',
	'Done',
]) as z.ZodType<WorkActStatus>;
