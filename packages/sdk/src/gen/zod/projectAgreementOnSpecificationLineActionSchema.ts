import { z } from 'zod';
import type { ProjectAgreementOnSpecificationLineAction } from '../types/ProjectAgreementOnSpecificationLineAction';

export const projectAgreementOnSpecificationLineActionSchema = z.enum([
	'Added',
	'Changed',
]) as z.ZodType<ProjectAgreementOnSpecificationLineAction>;
