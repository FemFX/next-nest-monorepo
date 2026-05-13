import { z } from 'zod';
import type { CreateSupplierOnResourceDto } from '../types/CreateSupplierOnResourceDto';

export const createSupplierOnResourceDtoSchema = z.object({
	unitPrice: z.coerce.number().min(0).optional(),
	url: z.union([z.coerce.string(), z.null()]).optional(),
	supplierId: z.coerce
		.number()
		.min(1)
		.describe(
			'Id \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430',
		),
}) as z.ZodType<CreateSupplierOnResourceDto>;
