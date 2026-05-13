import { z } from 'zod';
import type { DocumentTemplateScope } from '../types/DocumentTemplateScope';

export const documentTemplateScopeSchema = z.enum([
	'Contract',
	'AdditionalAgreement',
	'ArchitecturalDesign',
]) as z.ZodType<DocumentTemplateScope>;
