import { z } from 'zod';
import type { CreateSubcontractorOnWorkDto } from '../types/CreateSubcontractorOnWorkDto';

export const createSubcontractorOnWorkDtoSchema = z.object({
	unitPrice: z.coerce.number().min(0).optional(),
	subcontractorId: z.coerce
		.number()
		.min(1)
		.describe(
			'Id \u0441\u0443\u0431\u043F\u043E\u0434\u0440\u044F\u0434\u0447\u0438\u043A\u0430',
		),
}) as z.ZodType<CreateSubcontractorOnWorkDto>;
