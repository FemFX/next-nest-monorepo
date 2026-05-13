import { z } from 'zod';
import type { ConfigurationDocumentTemplateEntity } from '../types/ConfigurationDocumentTemplateEntity';
import { documentTemplateScopeSchema } from './documentTemplateScopeSchema';
import { roleSchema } from './roleSchema';

export const configurationDocumentTemplateEntitySchema = z.object({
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
	isArchived: z
		.boolean()
		.describe(
			'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
		),
	scope: z.lazy(() => documentTemplateScopeSchema),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
	file: z.object({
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
		order: z.coerce
			.number()
			.describe('\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430'),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		description: z.coerce.string().nullable(),
		object: z.object({
			id: z.coerce
				.string()
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
				),
			hash: z.coerce
				.string()
				.describe(
					'SHA256 \u0445\u0435\u0448 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
				),
			size: z.union([
				z.coerce.number().int(),
				z.coerce.string(),
				z.coerce.number(),
			]),
			extension: z.coerce
				.string()
				.describe(
					'\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430',
				),
			originalFilename: z.coerce
				.string()
				.describe(
					'\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u0438\u0437 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
				),
			mimeType: z.coerce
				.string()
				.describe('MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430'),
			hasThumbnail: z
				.boolean()
				.describe(
					'\u0415\u0441\u0442\u044C \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430 \u0444\u0430\u0439\u043B\u0430?',
				),
			uploadedAt: z
				.union([
					z.coerce.string(),
					z.coerce.string(),
					z.coerce.date(),
					z.coerce.number(),
				])
				.describe(
					'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
				),
		}),
		folderId: z.coerce
			.number()
			.min(0)
			.describe(
				'Id \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
			),
		relations: z.object({
			projectReportId: z.coerce.number().nullable(),
			projectStageId: z.coerce.number().nullable(),
			projectWorkId: z.coerce.number().nullable(),
			projectArchitecturalDocumentationId: z.coerce.number().nullable(),
			agreementScanId: z.coerce.number().nullable(),
			agreementTemplateId: z.coerce.number().nullable(),
			contractScanId: z.coerce.number().nullable(),
			contractTemplateId: z.coerce.number().nullable(),
			architecturalContractScanId: z.coerce.number().nullable(),
			architecturalContractTemplateId: z.coerce.number().nullable(),
			projectMediaFileId: z.coerce.number().nullable(),
		}),
		previousVersions: z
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
					title: z.coerce
						.string()
						.min(1)
						.max(255)
						.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
					description: z.coerce.string().nullable(),
					object: z.object({
						id: z.coerce
							.string()
							.describe(
								'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
							),
						hash: z.coerce
							.string()
							.describe(
								'SHA256 \u0445\u0435\u0448 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
							),
						size: z.union([
							z.coerce.number().int(),
							z.coerce.string(),
							z.coerce.number(),
						]),
						extension: z.coerce
							.string()
							.describe(
								'\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430',
							),
						originalFilename: z.coerce
							.string()
							.describe(
								'\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430 \u0438\u0437 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
							),
						mimeType: z.coerce
							.string()
							.describe(
								'MIME-\u0442\u0438\u043F \u0444\u0430\u0439\u043B\u0430',
							),
						hasThumbnail: z
							.boolean()
							.describe(
								'\u0415\u0441\u0442\u044C \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430 \u0444\u0430\u0439\u043B\u0430?',
							),
						uploadedAt: z
							.union([
								z.coerce.string(),
								z.coerce.string(),
								z.coerce.date(),
								z.coerce.number(),
							])
							.describe(
								'\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430',
							),
					}),
					objectId: z.coerce
						.string()
						.describe(
							'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
						),
					fileId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0430\u0439\u043B\u0430',
						),
					uploadedAt: z
						.union([
							z.coerce.string(),
							z.coerce.string(),
							z.coerce.date(),
							z.coerce.number(),
						])
						.describe(
							'\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0430\u0439\u043B\u0430',
						),
				}),
			)
			.describe(
				'\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0445 \u0432\u0435\u0440\u0441\u0438\u0439 \u0444\u0430\u0439\u043B\u0430',
			),
		isSystem: z
			.boolean()
			.describe(
				'\u0424\u043B\u0430\u0433, \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439, \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043B\u0438 \u0444\u0430\u0439\u043B \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u043C',
			),
		uploadedAt: z
			.union([
				z.coerce.string(),
				z.coerce.string(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.describe(
				'\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0430\u0439\u043B\u0430',
			),
		owner: z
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
				displayName: z.coerce
					.string()
					.min(2)
					.max(255)
					.describe(
						'\u0418\u043C\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
					),
				role: z.lazy(() => roleSchema),
				email: z.coerce
					.string()
					.email()
					.describe(
						'\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u043F\u043E\u0447\u0442\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
					),
				phone: z.coerce
					.string()
					.describe(
						'\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430',
					)
					.nullable()
					.nullish(),
				avatarId: z.coerce
					.string()
					.describe(
						'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u0432\u0430\u0442\u0430\u0440\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
					)
					.nullable()
					.nullish(),
				isBanned: z
					.boolean()
					.default(false)
					.describe(
						'\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D \u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C',
					)
					.optional(),
				isRestricted: z
					.boolean()
					.default(false)
					.describe(
						'\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D \u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C',
					)
					.optional(),
				contactId: z.coerce
					.number()
					.describe(
						'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
					)
					.nullable()
					.nullish(),
				lastSignInAt: z.coerce
					.date()
					.describe(
						'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438',
					)
					.nullable(),
			})
			.describe(
				'\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C',
			)
			.nullable(),
	}),
}) as z.ZodType<ConfigurationDocumentTemplateEntity>;
