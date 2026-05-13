import { z } from 'zod';
import type { AuditableEntity } from '../types/AuditableEntity';

export const auditableEntitySchema = z.enum([
	'Project',
	'Task',
	'Contact',
	'ArchitecturalProject',
	'ProjectResource',
	'ProjectWork',
]) as z.ZodType<AuditableEntity>;
