import { z } from 'zod';
import type { ProjectFinanceInfoEntity } from '../types/ProjectFinanceInfoEntity';

export const projectFinanceInfoEntitySchema = z.object({
	income: z.coerce.number(),
	outcome: z.coerce.number(),
	margin: z.coerce.number(),
}) as z.ZodType<ProjectFinanceInfoEntity>;
