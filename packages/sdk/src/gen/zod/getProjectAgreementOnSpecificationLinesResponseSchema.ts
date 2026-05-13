import { z } from 'zod';
import type { GetProjectAgreementOnSpecificationLinesResponse } from '../types/GetProjectAgreementOnSpecificationLinesResponse';
import { projectAgreementOnSpecificationLineActionSchema } from './projectAgreementOnSpecificationLineActionSchema';

export const getProjectAgreementOnSpecificationLinesResponseSchema = z.array(
	z.object({
		action: z.lazy(() => projectAgreementOnSpecificationLineActionSchema),
		value: z.coerce
			.string()
			.describe(
				'\u041D\u043E\u0432\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435',
			),
		lineId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		createdAt: z.union([
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.date(),
			z.coerce.number(),
		]),
	}),
) as z.ZodType<GetProjectAgreementOnSpecificationLinesResponse>;
