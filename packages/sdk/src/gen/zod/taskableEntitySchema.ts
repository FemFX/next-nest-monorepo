import { z } from 'zod';
import type { TaskableEntity } from '../types/TaskableEntity';

export const taskableEntitySchema = z.enum([
	'Project',
	'ArchitecturalProject',
	'Contact',
	'ProjectReport',
	'ProjectIssue',
]) as z.ZodType<TaskableEntity>;
