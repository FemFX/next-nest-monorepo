import { z } from 'zod';
import type { CompanyLegalEntity } from '../types/CompanyLegalEntity';

/**
 * @description Юридическое лицо
 */
export const companyLegalEntitySchema = z
	.object({
		id: z.coerce
			.number()
			.int()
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
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u044E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043B\u0438\u0446\u0430',
			),
		description: z.coerce
			.string()
			.max(5000)
			.describe('\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435')
			.nullable()
			.nullish(),
		fullName: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u041F\u043E\u043B\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
			)
			.nullable()
			.nullish(),
		shortName: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u041A\u0440\u0430\u0442\u043A\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
			)
			.nullable()
			.nullish(),
		inn: z.coerce
			.string()
			.regex(/^\d{10}|\d{12}$/)
			.describe('\u0418\u041D\u041D'),
		kpp: z.coerce
			.string()
			.regex(/^\d{9}$/)
			.describe('\u041A\u041F\u041F')
			.nullable()
			.nullish(),
		email: z.coerce
			.string()
			.email()
			.describe(
				'\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u043F\u043E\u0447\u0442\u0430',
			)
			.nullable()
			.nullish(),
		phone: z.coerce
			.string()
			.regex(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/)
			.describe('\u0422\u0435\u043B\u0435\u0444\u043E\u043D')
			.nullable()
			.nullish(),
		website: z.coerce
			.string()
			.url()
			.max(255)
			.describe('\u0412\u0435\u0431-\u0441\u0430\u0439\u0442')
			.nullable()
			.nullish(),
		legalAddress: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u042E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441',
			)
			.nullable()
			.nullish(),
		postalAddress: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u041F\u043E\u0447\u0442\u043E\u0432\u044B\u0439 \u0430\u0434\u0440\u0435\u0441',
			)
			.nullable()
			.nullish(),
		actualAddress: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441',
			)
			.nullable()
			.nullish(),
		directorName: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u0418\u043C\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u0442\u0430',
			)
			.nullable()
			.nullish(),
		directorSurname: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u0424\u0430\u043C\u0438\u043B\u0438\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u0442\u0430',
			)
			.nullable()
			.nullish(),
		directorPatronymic: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u0442\u0430',
			)
			.nullable()
			.nullish(),
	})
	.describe(
		'\u042E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043B\u0438\u0446\u043E',
	) as z.ZodType<CompanyLegalEntity>;
