import { z } from 'zod';
import type { GetSessionsResponse } from '../types/GetSessionsResponse';
import { roleSchema } from './roleSchema';

export const getSessionsResponseSchema = z.array(
	z.object({
		id: z.coerce
			.string()
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0435\u0441\u0441\u0438\u0438',
			),
		expiresAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0438\u0441\u0442\u0435\u0447\u0435\u043D\u0438\u044F \u0441\u0435\u0441\u0441\u0438\u0438',
			),
		userAgent: z.union([z.coerce.string(), z.null()]).optional(),
		fresh: z
			.boolean()
			.describe(
				'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0447\u0442\u043E \u0441\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441\u0435\u0441\u0441\u0438\u0438 \u0431\u044B\u043B \u043F\u0440\u043E\u0434\u043B\u0435\u043D, \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C cookie',
			),
		ip: z.union([z.coerce.string(), z.null()]).optional(),
		country: z.union([z.coerce.string(), z.null()]).optional(),
		city: z.union([z.coerce.string(), z.null()]).optional(),
		platform: z.coerce
			.string()
			.describe(
				'\u041F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 (iOS, Android, \u0438\u043B\u0438 browser)',
			),
		isMobile: z
			.boolean()
			.describe(
				'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u043C',
			),
		browser: z
			.union([
				z
					.object({
						name: z.coerce
							.string()
							.describe(
								'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430',
							)
							.optional(),
						version: z.coerce
							.string()
							.describe(
								'\u0412\u0435\u0440\u0441\u0438\u044F \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430',
							)
							.optional(),
						major: z.coerce
							.string()
							.describe(
								'\u041C\u0430\u0436\u043E\u0440\u043D\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430',
							)
							.optional(),
						type: z.coerce
							.string()
							.describe(
								'\u0422\u0438\u043F \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430',
							)
							.optional(),
					})
					.strict(),
				z.null(),
			])
			.optional(),
		device: z
			.union([
				z
					.object({
						model: z.coerce
							.string()
							.describe(
								'\u041C\u043E\u0434\u0435\u043B\u044C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430',
							)
							.optional(),
						type: z.coerce
							.string()
							.describe(
								'\u0422\u0438\u043F \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430',
							)
							.optional(),
						vendor: z.coerce
							.string()
							.describe(
								'\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430',
							)
							.optional(),
					})
					.strict(),
				z.null(),
			])
			.optional(),
		engine: z
			.union([
				z
					.object({
						name: z.coerce
							.string()
							.describe(
								'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0434\u0432\u0438\u0436\u043A\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430',
							)
							.optional(),
						version: z.coerce
							.string()
							.describe(
								'\u0412\u0435\u0440\u0441\u0438\u044F \u0434\u0432\u0438\u0436\u043A\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430',
							)
							.optional(),
					})
					.strict(),
				z.null(),
			])
			.optional(),
		os: z
			.union([
				z
					.object({
						name: z.coerce
							.string()
							.describe(
								'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u044B',
							)
							.optional(),
						version: z.coerce
							.string()
							.describe(
								'\u0412\u0435\u0440\u0441\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u044B',
							)
							.optional(),
					})
					.strict(),
				z.null(),
			])
			.optional(),
		cpu: z
			.union([
				z
					.object({
						architecture: z.coerce
							.string()
							.describe(
								'\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440\u0430',
							)
							.optional(),
					})
					.strict(),
				z.null(),
			])
			.optional(),
		userId: z.coerce
			.number()
			.describe(
				'ID \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u0441 \u0441\u0435\u0441\u0441\u0438\u0435\u0439',
			),
		user: z.object({
			id: z.coerce
				.number()
				.describe(
					'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
				),
			role: z.lazy(() => roleSchema),
			avatarId: z.union([z.coerce.string(), z.null()]).optional(),
			telegramId: z.union([z.coerce.string(), z.null()]).optional(),
			displayName: z.coerce
				.string()
				.describe(
					'\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u043C\u043E\u0435 \u0438\u043C\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
				),
			email: z.coerce
				.string()
				.email()
				.describe(
					'\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u043F\u043E\u0447\u0442\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
				),
			phone: z.union([z.coerce.string(), z.null()]).optional(),
			isBanned: z
				.boolean()
				.describe(
					'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D \u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C',
				),
			isRestricted: z
				.boolean()
				.describe(
					'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D \u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C',
				),
			isAdmin: z
				.boolean()
				.describe(
					'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C',
				),
			hasPassword: z
				.boolean()
				.describe(
					'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0438\u043C\u0435\u0435\u0442 \u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u043F\u0430\u0440\u043E\u043B\u044C',
				),
		}),
		lastActivityAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438',
			),
		createdAt: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0441\u0435\u0441\u0441\u0438\u0438',
			),
	}),
) as z.ZodType<GetSessionsResponse>;
