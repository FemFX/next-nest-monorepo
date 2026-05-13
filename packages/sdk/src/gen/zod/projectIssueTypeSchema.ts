import { z } from 'zod';
import type { ProjectIssueType } from '../types/ProjectIssueType';

export const projectIssueTypeSchema = z.enum([
	'Directive',
	'Defect',
]) as z.ZodType<ProjectIssueType>;
