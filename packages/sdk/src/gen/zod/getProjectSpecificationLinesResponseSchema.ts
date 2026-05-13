import { z } from 'zod';
import type { GetProjectSpecificationLinesResponse } from '../types/GetProjectSpecificationLinesResponse';
import { projectAgreementOnSpecificationLineActionSchema } from './projectAgreementOnSpecificationLineActionSchema';

export const getProjectSpecificationLinesResponseSchema = z.array(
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
		order: z.coerce
			.number()
			.min(0)
			.describe(
				'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438',
			),
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0421\u0432\u044F\u0437\u044C \u0441 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C',
			),
		value: z.coerce
			.string()
			.describe(
				'\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0441\u0442\u0440\u043E\u043A\u0438',
			),
		originalValue: z.coerce
			.string()
			.describe(
				'\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0441\u0442\u0440\u043E\u043A\u0438',
			),
		action: z.lazy(() => projectAgreementOnSpecificationLineActionSchema),
		prevValues: z
			.array(
				z.object({
					value: z.coerce.string(),
					agreementId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						),
					title: z.coerce.string(),
				}),
			)
			.optional(),
		destination: z
			.object({
				number: z.coerce.string(),
				id: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					),
				title: z.coerce.string(),
			})
			.optional(),
	}),
) as z.ZodType<GetProjectSpecificationLinesResponse>;
