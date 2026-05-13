import { z } from 'zod';
import { createProjectAgreementOnSpecificationLineDtoSchema } from '../createProjectAgreementOnSpecificationLineDtoSchema';
import { projectAgreementOnSpecificationLineEntitySchema } from '../projectAgreementOnSpecificationLineEntitySchema';

export const createProjectAgreementOnSpecificationLinePathParamsSchema =
	z.object({
		agreementId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
	});

export const createProjectAgreementOnSpecificationLine200Schema = z.lazy(
	() => projectAgreementOnSpecificationLineEntitySchema,
);

export const createProjectAgreementOnSpecificationLineMutationRequestSchema =
	z.lazy(() => createProjectAgreementOnSpecificationLineDtoSchema);

export const createProjectAgreementOnSpecificationLineMutationResponseSchema =
	z.lazy(() => projectAgreementOnSpecificationLineEntitySchema);
