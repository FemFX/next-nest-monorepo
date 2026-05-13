import { z } from 'zod';
import type { UpdateSubcontractorOnWorkDto } from '../types/UpdateSubcontractorOnWorkDto';

export const updateSubcontractorOnWorkDtoSchema = z.object({
	unitPrice: z.coerce.number().min(0).optional(),
}) as z.ZodType<UpdateSubcontractorOnWorkDto>;
