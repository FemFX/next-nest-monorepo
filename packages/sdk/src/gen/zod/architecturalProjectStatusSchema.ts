import { z } from 'zod';
import type { ArchitecturalProjectStatus } from '../types/ArchitecturalProjectStatus';

export const architecturalProjectStatusSchema = z.enum([
	'Draft',
	'InProgress',
	'Cancelled',
	'OnHold',
	'Done',
	'Completed',
]) as z.ZodType<ArchitecturalProjectStatus>;
