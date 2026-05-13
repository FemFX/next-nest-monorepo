import { z } from 'zod';
import type { UpdateSupplyRequestDto } from '../types/UpdateSupplyRequestDto';
import { supplyRequestStatusSchema } from './supplyRequestStatusSchema';

export const updateSupplyRequestDtoSchema = z.object({
	content: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435')
		.optional(),
	status: z.lazy(() => supplyRequestStatusSchema).optional(),
	acceptedAt: z
		.union([
			z.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			]),
			z.null(),
		])
		.optional(),
	deliveryDate: z
		.union([
			z.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			]),
			z.null(),
		])
		.optional(),
	deadline: z
		.union([
			z.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			]),
			z.null(),
		])
		.optional(),
}) as z.ZodType<UpdateSupplyRequestDto>;
