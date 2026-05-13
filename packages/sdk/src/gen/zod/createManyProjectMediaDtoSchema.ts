import { z } from 'zod';
import type { CreateManyProjectMediaDto } from '../types/CreateManyProjectMediaDto';

export const createManyProjectMediaDtoSchema = z.object({
	data: z
		.array(
			z.object({
				order: z.coerce
					.number()
					.describe(
						'\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430',
					)
					.optional(),
				title: z.coerce
					.string()
					.min(1)
					.max(255)
					.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
				description: z.union([z.coerce.string(), z.null()]).optional(),
				folderId: z.coerce
					.number()
					.min(0)
					.describe(
						'Id \u043F\u0430\u043F\u043A\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
					)
					.optional(),
				objectId: z.coerce
					.string()
					.describe(
						'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0444\u0430\u0439\u043B',
					),
				contractScanId: z.coerce
					.number()
					.min(1)
					.describe(
						'Id \u0441\u043A\u0430\u043D\u0430 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430',
					)
					.optional(),
				agreementScanId: z.coerce
					.number()
					.min(1)
					.describe(
						'Id \u0441\u043A\u0430\u043D\u0430 \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
					)
					.optional(),
				architecturalContractScanId: z.coerce
					.number()
					.min(1)
					.describe(
						'Id \u0441\u043A\u0430\u043D\u0430 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430',
					)
					.optional(),
				architecturalAgreementScanId: z.coerce
					.number()
					.min(1)
					.describe(
						'Id \u0441\u043A\u0430\u043D\u0430 \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
					)
					.optional(),
				projectDocumentationId: z.coerce
					.number()
					.min(1)
					.describe(
						'Id \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u043E\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u0435\u0439 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
					)
					.optional(),
				stageId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					)
					.optional(),
				workId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					)
					.optional(),
				reportId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					)
					.optional(),
			}),
		)
		.describe(
			'\u041C\u0430\u0441\u0441\u0438\u0432 \u0444\u0430\u0439\u043B\u043E\u0432',
		),
}) as z.ZodType<CreateManyProjectMediaDto>;
