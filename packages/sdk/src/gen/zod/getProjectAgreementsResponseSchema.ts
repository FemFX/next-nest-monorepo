import { z } from 'zod';
import type { GetProjectAgreementsResponse } from '../types/GetProjectAgreementsResponse';
import { userEntitySchema } from './userEntitySchema';

export const getProjectAgreementsResponseSchema = z.array(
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
		number: z.coerce
			.string()
			.min(1)
			.describe(
				'\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
			),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe(
				'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
			),
		documentText: z.coerce
			.string()
			.min(1)
			.describe(
				'\u0422\u0435\u043A\u0441\u0442 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430',
			),
		durationChange: z.coerce
			.number()
			.describe(
				'\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0441\u0440\u043E\u043A\u0430 \u0432 \u0434\u043D\u044F\u0445',
			),
		amountChange: z.coerce
			.number()
			.describe(
				'\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0441\u0443\u043C\u043C\u044B',
			),
		termsChanged: z
			.boolean()
			.describe(
				'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0431\u044B\u043B\u0438 \u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u0443\u0441\u043B\u043E\u0432\u0438\u044F',
			),
		newTermsAdded: z
			.boolean()
			.describe(
				'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0431\u044B\u043B\u0438 \u043B\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B \u043D\u043E\u0432\u044B\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F',
			),
		signedDate: z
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
		isPaid: z
			.boolean()
			.describe(
				'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u043B\u0438 \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435',
			),
		planPayments: z
			.array(
				z
					.object({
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
						description: z
							.union([z.coerce.string(), z.null()])
							.describe(
								'\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
							)
							.optional(),
						type: z
							.union([z.coerce.string(), z.coerce.string()])
							.describe(
								'\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 (income/outcome)',
							),
						date: z
							.union([z.coerce.date(), z.null()])
							.describe(
								'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
							)
							.optional(),
						amount: z.coerce
							.number()
							.min(0)
							.describe(
								'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
							),
						isPaid: z
							.boolean()
							.describe('\u041E\u043F\u043B\u0430\u0447\u0435\u043D?'),
						paidAmount: z.coerce
							.number()
							.describe(
								'\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
							),
						projectId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						architecturalProjectId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						projectAgreementId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						supplyOrderId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						projectContractId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						architecturalProjectContractId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						workActId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						counterpartyId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						counterparty: z
							.union([
								z
									.object({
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
										type: z
											.union([
												z.coerce.string(),
												z.coerce.string(),
												z.coerce.string(),
											])
											.describe(
												'\u0422\u0438\u043F \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442\u0430',
											),
										categories: z
											.array(
												z.union([
													z.coerce.string(),
													z.coerce.string(),
													z.coerce.string(),
													z.coerce.string(),
													z.coerce.string(),
												]),
											)
											.describe(
												'\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442\u0430',
											),
										title: z.coerce
											.string()
											.min(1)
											.max(255)
											.describe(
												'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442\u0430',
											),
										inn: z.union([z.coerce.string(), z.null()]),
										notes: z.union([z.coerce.string(), z.null()]),
										fullName: z.union([z.coerce.string(), z.null()]),
										shortName: z.union([z.coerce.string(), z.null()]),
										kpp: z.union([z.coerce.string(), z.null()]),
										ogrn: z.union([z.coerce.string(), z.null()]),
										okpo: z.union([z.coerce.string(), z.null()]),
										name: z.union([z.coerce.string(), z.null()]),
										surname: z.union([z.coerce.string(), z.null()]),
										patronymic: z.union([z.coerce.string(), z.null()]),
										passportSeries: z.union([z.coerce.string(), z.null()]),
										passportNumber: z.union([z.coerce.string(), z.null()]),
										passportIssueDate: z.union([
											z.union([
												z.coerce.string(),
												z.coerce.date(),
												z.coerce.date(),
												z.coerce.number(),
											]),
											z.null(),
										]),
										passportIssuedBy: z.union([z.coerce.string(), z.null()]),
										passportDepartmentCode: z.union([
											z.coerce.string(),
											z.null(),
										]),
										email: z.union([z.coerce.string(), z.null()]),
										phone: z.union([z.coerce.string(), z.null()]),
										website: z.union([z.coerce.string(), z.null()]),
										legalAddress: z.union([z.coerce.string(), z.null()]),
										postalAddress: z.union([z.coerce.string(), z.null()]),
										actualAddress: z.union([z.coerce.string(), z.null()]),
										isArchived: z
											.boolean()
											.describe(
												'\u0423\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D \u043B\u0438 \u044D\u0442\u043E\u0442 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442',
											),
									})
									.strict(),
								z.null(),
							])
							.describe(
								'\u041A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442',
							)
							.optional(),
						accountId: z
							.union([z.coerce.number(), z.null()])
							.describe(
								'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
							)
							.optional(),
						projectTitle: z.coerce
							.string()
							.describe('\u041F\u0440\u043E\u0435\u043A\u0442')
							.optional(),
						architecturalProjectTitle: z.coerce
							.string()
							.describe(
								'\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442',
							)
							.optional(),
						accountTitle: z.coerce
							.string()
							.describe('\u0421\u0447\u0435\u0442')
							.optional(),
						articleTitle: z.coerce
							.string()
							.describe('\u0421\u0442\u0430\u0442\u044C\u044F')
							.optional(),
						workActTitle: z.coerce
							.string()
							.describe('\u0410\u043A\u0442 \u0440\u0430\u0431\u043E\u0442')
							.optional(),
						orderTitle: z.coerce
							.string()
							.describe('\u0417\u0430\u043A\u0430\u0437')
							.optional(),
						projectAgreementTitle: z.coerce
							.string()
							.describe(
								'\u0414\u043E\u043F \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435',
							)
							.optional(),
						cashFlows: z
							.array(
								z
									.object({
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
										amount: z.coerce
											.number()
											.min(0)
											.describe('\u0421\u0443\u043C\u043C\u0430'),
										comment: z.coerce
											.string()
											.max(255)
											.describe(
												'\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
											),
										transactionId: z.coerce
											.number()
											.min(1)
											.describe(
												'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
											),
										articleId: z
											.union([z.coerce.number(), z.null()])
											.describe(
												'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
											)
											.optional(),
										article: z
											.union([
												z
													.object({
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
														isArchived: z
															.boolean()
															.describe(
																'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
															),
														type: z
															.union([
																z.coerce.string(),
																z.coerce.string(),
																z.coerce.string(),
															])
															.describe(
																'\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
															),
														kind: z
															.union([
																z.coerce.string(),
																z.coerce.string(),
																z.coerce.string(),
															])
															.describe(
																'\u0412\u0438\u0434 \u0434\u0435\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438',
															),
														category: z
															.union([
																z.coerce.string(),
																z.coerce.string(),
																z.coerce.string(),
																z.coerce.string(),
																z.coerce.string(),
																z.coerce.string(),
																z.coerce.string(),
															])
															.describe(
																'\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
															),
														title: z.coerce
															.string()
															.min(1)
															.max(255)
															.describe(
																'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
															),
														description: z
															.union([z.coerce.string(), z.null()])
															.describe(
																'\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435',
															)
															.optional(),
														order: z.coerce
															.number()
															.min(0)
															.describe(
																'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438',
															),
														parentId: z
															.union([z.coerce.number(), z.null()])
															.describe(
																'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
															)
															.optional(),
													})
													.strict(),
												z.null(),
											])
											.describe(
												'\u0424\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F',
											)
											.optional(),
										projectId: z
											.union([z.coerce.number(), z.null()])
											.describe(
												'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
											)
											.optional(),
										architecturalProjectId: z
											.union([z.coerce.number(), z.null()])
											.describe(
												'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
											)
											.optional(),
										entityTitle: z
											.union([z.coerce.string(), z.null()])
											.describe(
												'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0432\u044F\u0437\u0438',
											)
											.optional(),
										planPaymentId: z
											.union([z.coerce.number(), z.null()])
											.describe(
												'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
											)
											.optional(),
										paymentStageId: z
											.union([z.coerce.number(), z.null()])
											.describe(
												'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
											)
											.optional(),
										projectStageId: z
											.union([z.coerce.number(), z.null()])
											.describe(
												'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
											)
											.optional(),
										paymentStageTitle: z.coerce
											.string()
											.describe(
												'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u044D\u0442\u0430\u043F\u0430 \u043E\u043F\u043B\u0430\u0442\u044B',
											)
											.optional(),
										projectStageTitle: z.coerce
											.string()
											.describe(
												'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u044D\u0442\u0430\u043F\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
											)
											.optional(),
										transactionTitle: z.coerce
											.string()
											.describe(
												'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
											),
										transactionComment: z.coerce
											.string()
											.describe(
												'\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435 \u043A \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
											)
											.optional(),
										accrualDate: z.coerce
											.date()
											.describe(
												'\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
											),
									})
									.describe(
										'\u0417\u0430\u043F\u0438\u0441\u044C \u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u0445 \u0441\u0440\u0435\u0434\u0441\u0442\u0432',
									),
							)
							.describe(
								'\u0421\u043F\u0438\u0441\u043E\u043A \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u0445 \u043F\u043E\u0442\u043E\u043A\u043E\u0432 (\u0414\u0414\u0421)',
							),
					})
					.describe(
						'\u041F\u043B\u0430\u043D\u043E\u0432\u044B\u0439 \u043F\u043B\u0430\u0442\u0435\u0436',
					),
			)
			.describe(
				'\u0421\u043F\u0438\u0441\u043E\u043A \u044D\u0442\u0430\u043F\u043E\u0432 \u043E\u043F\u043B\u0430\u0442\u044B',
			),
		template: z
			.union([
				z
					.object({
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
							.describe(
								'\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430',
							),
						title: z.coerce
							.string()
							.min(1)
							.max(255)
							.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
						description: z.union([z.coerce.string(), z.null()]),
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
							size: z.union([z.coerce.string(), z.coerce.number()]),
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
									z.coerce.date(),
									z.coerce.date(),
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
							projectReportId: z.union([z.coerce.number(), z.null()]),
							projectStageId: z.union([z.coerce.number(), z.null()]),
							projectWorkId: z.union([z.coerce.number(), z.null()]),
							projectArchitecturalDocumentationId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							agreementScanId: z.union([z.coerce.number(), z.null()]),
							agreementTemplateId: z.union([z.coerce.number(), z.null()]),
							contractScanId: z.union([z.coerce.number(), z.null()]),
							contractTemplateId: z.union([z.coerce.number(), z.null()]),
							architecturalContractScanId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							architecturalContractTemplateId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							projectMediaFileId: z.union([z.coerce.number(), z.null()]),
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
										.describe(
											'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
										),
									description: z.union([z.coerce.string(), z.null()]),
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
										size: z.union([z.coerce.string(), z.coerce.number()]),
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
												z.coerce.date(),
												z.coerce.date(),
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
											z.coerce.date(),
											z.coerce.date(),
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
						owner: z.union([z.lazy(() => userEntitySchema), z.null()]),
						uploadedAt: z
							.union([
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.number(),
							])
							.describe(
								'\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0430\u0439\u043B\u0430',
							),
					})
					.strict(),
				z.null(),
			])
			.describe(
				'\u0428\u0430\u0431\u043B\u043E\u043D \u0444\u0430\u0439\u043B\u0430 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
			)
			.optional(),
		scan: z
			.union([
				z
					.object({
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
							.describe(
								'\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430',
							),
						title: z.coerce
							.string()
							.min(1)
							.max(255)
							.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
						description: z.union([z.coerce.string(), z.null()]),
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
							size: z.union([z.coerce.string(), z.coerce.number()]),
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
									z.coerce.date(),
									z.coerce.date(),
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
							projectReportId: z.union([z.coerce.number(), z.null()]),
							projectStageId: z.union([z.coerce.number(), z.null()]),
							projectWorkId: z.union([z.coerce.number(), z.null()]),
							projectArchitecturalDocumentationId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							agreementScanId: z.union([z.coerce.number(), z.null()]),
							agreementTemplateId: z.union([z.coerce.number(), z.null()]),
							contractScanId: z.union([z.coerce.number(), z.null()]),
							contractTemplateId: z.union([z.coerce.number(), z.null()]),
							architecturalContractScanId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							architecturalContractTemplateId: z.union([
								z.coerce.number(),
								z.null(),
							]),
							projectMediaFileId: z.union([z.coerce.number(), z.null()]),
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
										.describe(
											'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435',
										),
									description: z.union([z.coerce.string(), z.null()]),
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
										size: z.union([z.coerce.string(), z.coerce.number()]),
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
												z.coerce.date(),
												z.coerce.date(),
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
											z.coerce.date(),
											z.coerce.date(),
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
						owner: z.union([z.lazy(() => userEntitySchema), z.null()]),
						uploadedAt: z
							.union([
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.number(),
							])
							.describe(
								'\u0414\u0430\u0442\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0430\u0439\u043B\u0430',
							),
					})
					.strict(),
				z.null(),
			])
			.describe(
				'\u0421\u043A\u0430\u043D \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u043D\u043E\u0433\u043E \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
			)
			.optional(),
		isSigned: z.boolean().default(false),
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u043C\u0443 \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435',
			),
	}),
) as z.ZodType<GetProjectAgreementsResponse>;
