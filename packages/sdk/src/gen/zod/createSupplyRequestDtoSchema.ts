import { z } from 'zod';
import type { CreateSupplyRequestDto } from '../types/CreateSupplyRequestDto';
import { supplyRequestStatusSchema } from './supplyRequestStatusSchema';

export const createSupplyRequestDtoSchema = z.object({
	content: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435'),
	status: z.lazy(() => supplyRequestStatusSchema),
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
	projectId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
	attachments: z.array(
		z.object({
			title: z.coerce
				.string()
				.min(1)
				.max(255)
				.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
			objectId: z.coerce
				.string()
				.describe(
					'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435',
				),
		}),
	),
}) as z.ZodType<CreateSupplyRequestDto>;
