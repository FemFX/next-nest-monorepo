import { z } from 'zod';
import type { GetProjectContactsResponse } from '../types/GetProjectContactsResponse';
import { contactTypeSchema } from './contactTypeSchema';
import { genderSchema } from './genderSchema';
import { maritalStatusSchema } from './maritalStatusSchema';
import { socialNetworkSchema } from './socialNetworkSchema';

export const getProjectContactsResponseSchema = z.array(
	z.object({
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			),
		contact: z.object({
			id: z.coerce
				.number()
				.min(1)
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
				),
			createdAt: z.coerce
				.date()
				.describe(
					'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
				),
			updatedAt: z.coerce
				.date()
				.describe(
					'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
				),
			types: z
				.array(z.lazy(() => contactTypeSchema))
				.describe('\u0422\u0438\u043F\u044B'),
			title: z.coerce
				.string()
				.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
			surname: z.coerce
				.string()
				.max(255)
				.describe('\u0424\u0430\u043C\u0438\u043B\u0438\u044F'),
			name: z.coerce.string().max(255).describe('\u0418\u043C\u044F'),
			patronymic: z.coerce
				.string()
				.max(255)
				.describe('\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E'),
			fullName: z.coerce
				.string()
				.describe('\u041F\u043E\u043B\u043D\u043E\u0435 \u0438\u043C\u044F'),
			initials: z.coerce
				.string()
				.describe('\u0418\u043D\u0438\u0446\u0438\u0430\u043B\u044B'),
			clarification: z.coerce
				.string()
				.max(255)
				.describe('\u0423\u0442\u043E\u0447\u043D\u0435\u043D\u0438\u0435'),
			gender: z.lazy(() => genderSchema),
			maritalStatus: z.lazy(() => maritalStatusSchema),
			birthday: z.union([
				z.union([
					z.coerce.date(),
					z.coerce.date(),
					z.coerce.date(),
					z.coerce.number(),
				]),
				z.null(),
			]),
			email: z.union([z.coerce.string(), z.null()]),
			phone: z.union([z.coerce.string(), z.null()]),
			notes: z.union([z.coerce.string(), z.null()]),
			userId: z.union([z.coerce.number(), z.null()]),
			socialNetworks: z
				.array(
					z.object({
						id: z.coerce
							.number()
							.min(1)
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							),
						createdAt: z.coerce
							.date()
							.describe(
								'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
							),
						updatedAt: z.coerce
							.date()
							.describe(
								'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
							),
						platform: z.lazy(() => socialNetworkSchema),
						username: z.coerce
							.string()
							.min(1)
							.max(255)
							.describe('\u041B\u043E\u0433\u0438\u043D'),
						url: z.coerce
							.string()
							.describe('\u0421\u0441\u044B\u043B\u043A\u0430'),
						contactId: z.coerce
							.number()
							.min(1)
							.describe(
								'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430',
							),
					}),
				)
				.describe(
					'\u0421\u043E\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0435\u0442\u0438',
				),
		}),
		contactId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430',
			),
		comment: z.union([z.coerce.string(), z.null()]),
		assignedAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F',
			),
		updatedAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
			),
	}),
) as z.ZodType<GetProjectContactsResponse>;
