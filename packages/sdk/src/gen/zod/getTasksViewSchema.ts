import { z } from 'zod';
import type { GetTasksView } from '../types/GetTasksView';

export const getTasksViewSchema = z.enum([
	'inbox',
	'today',
	'tomorrow',
	'week',
	'all',
	'completed',
	'without_deadline',
	'assigned',
	'observing',
	'co_assigned',
	'waiting_review',
	'with_upcoming_deadlines',
]) as z.ZodType<GetTasksView>;
