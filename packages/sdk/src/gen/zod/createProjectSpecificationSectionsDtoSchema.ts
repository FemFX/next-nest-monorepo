import { z } from 'zod';
import type { CreateProjectSpecificationSectionsDto } from '../types/CreateProjectSpecificationSectionsDto';

export const createProjectSpecificationSectionsDtoSchema = z.object({
	count: z.coerce.number().min(0),
}) as z.ZodType<CreateProjectSpecificationSectionsDto>;
