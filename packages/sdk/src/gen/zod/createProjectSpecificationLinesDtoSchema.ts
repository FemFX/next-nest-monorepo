import { z } from 'zod';
import type { CreateProjectSpecificationLinesDto } from '../types/CreateProjectSpecificationLinesDto';

export const createProjectSpecificationLinesDtoSchema = z.object({
	count: z.coerce.number().min(0),
}) as z.ZodType<CreateProjectSpecificationLinesDto>;
