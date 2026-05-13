import { z } from 'zod';
import type { UpdateSupplierOnResourceDto } from '../types/UpdateSupplierOnResourceDto';

export const updateSupplierOnResourceDtoSchema = z.object({
	unitPrice: z.coerce.number().min(0).optional(),
	url: z.union([z.coerce.string(), z.null()]).optional(),
}) as z.ZodType<UpdateSupplierOnResourceDto>;
