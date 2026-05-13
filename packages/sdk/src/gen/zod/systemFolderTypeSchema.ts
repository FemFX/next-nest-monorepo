import { z } from 'zod';
import type { SystemFolderType } from '../types/SystemFolderType';

export const systemFolderTypeSchema = z.enum([
	'ArchitecturalProjects',
	'Projects',
	'DocumentTemplates',
]) as z.ZodType<SystemFolderType>;
