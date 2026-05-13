import { z } from 'zod';
import type { AttachmentableEntity } from '../types/AttachmentableEntity';

export const attachmentableEntitySchema = z.enum([
	'Task',
	'Comment',
	'Contact',
	'Transaction',
	'PlanPayment',
	'ProjectReport',
	'SupplyOrder',
	'SupplyRequest',
	'WorkAct',
	'Message',
	'ProjectIssue',
]) as z.ZodType<AttachmentableEntity>;
