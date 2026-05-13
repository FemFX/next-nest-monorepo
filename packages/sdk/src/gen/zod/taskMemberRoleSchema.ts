import { z } from 'zod';
import type { TaskMemberRole } from '../types/TaskMemberRole';

export const taskMemberRoleSchema = z.enum([
	'Creator',
	'Observer',
	'Assignee',
	'CoAssignee',
]) as z.ZodType<TaskMemberRole>;
