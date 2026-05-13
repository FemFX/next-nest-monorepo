import { z } from 'zod';
import type { UpdateContactDto } from '../types/UpdateContactDto';
import { contactTypeSchema } from './contactTypeSchema';
import { genderSchema } from './genderSchema';
import { maritalStatusSchema } from './maritalStatusSchema';
import { socialNetworkSchema } from './socialNetworkSchema';

export const updateContactDtoSchema = z.object({
	types: z
		.array(z.lazy(() => contactTypeSchema))
		.describe('\u0422\u0438\u043F\u044B')
		.optional(),
	surname: z.coerce
		.string()
		.max(255)
		.describe('\u0424\u0430\u043C\u0438\u043B\u0438\u044F')
		.optional(),
	name: z.coerce.string().max(255).describe('\u0418\u043C\u044F').optional(),
	patronymic: z.coerce
		.string()
		.max(255)
		.describe('\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E')
		.optional(),
	clarification: z.coerce
		.string()
		.max(255)
		.describe('\u0423\u0442\u043E\u0447\u043D\u0435\u043D\u0438\u0435')
		.optional(),
	gender: z.lazy(() => genderSchema).optional(),
	maritalStatus: z.lazy(() => maritalStatusSchema).optional(),
	birthday: z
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
	email: z.union([z.coerce.string(), z.null()]).optional(),
	phone: z.union([z.coerce.string(), z.null()]).optional(),
	notes: z.union([z.coerce.string(), z.null()]).optional(),
	userId: z.union([z.coerce.number(), z.null()]).optional(),
	socialNetworks: z
		.array(
			z.object({
				platform: z.lazy(() => socialNetworkSchema),
				username: z.coerce
					.string()
					.min(1)
					.max(255)
					.describe('\u041B\u043E\u0433\u0438\u043D'),
			}),
		)
		.optional(),
}) as z.ZodType<UpdateContactDto>;
