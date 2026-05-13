import { z } from 'zod';
import type { CommentableEntity } from '../types/CommentableEntity';

export const commentableEntitySchema = z.enum([
	'Task',
	'Contact',
	'PlanPayment',
	'Project',
	'ArchitecturalProject',
	'WorkAct',
	'SupplyOrder',
	'SupplyRequest',
	'ProjectIssue',
	'ProjectReport',
	'Transaction',
]) as z.ZodType<CommentableEntity>;
