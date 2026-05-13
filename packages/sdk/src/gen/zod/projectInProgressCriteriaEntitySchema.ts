import { z } from 'zod';
import type { ProjectInProgressCriteriaEntity } from '../types/ProjectInProgressCriteriaEntity';

export const projectInProgressCriteriaEntitySchema = z.object({
	hasSpecification: z.boolean(),
	hasMembers: z.boolean(),
	hasStages: z.boolean(),
	hasWorks: z.boolean(),
	hasClient: z.boolean(),
	hasProjectDocumentation: z.boolean(),
	hasPositiveContractAmount: z.boolean(),
	hasContractSignedDate: z.boolean(),
	hasContractNumber: z.boolean(),
	hasContractDuration: z.boolean(),
}) as z.ZodType<ProjectInProgressCriteriaEntity>;
