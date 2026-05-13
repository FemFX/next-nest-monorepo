import { z } from 'zod';
import type { UpdateContactOnCounterpartyDto } from '../types/UpdateContactOnCounterpartyDto';

export const updateContactOnCounterpartyDtoSchema = z.object({
	comment: z.union([z.coerce.string(), z.null()]).optional(),
}) as z.ZodType<UpdateContactOnCounterpartyDto>;
