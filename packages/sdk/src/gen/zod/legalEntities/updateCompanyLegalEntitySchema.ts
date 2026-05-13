import { z } from 'zod';
import { companyLegalEntitySchema } from '../companyLegalEntitySchema';
import { updateCompanyLegalEntityDtoSchema } from '../updateCompanyLegalEntityDtoSchema';

export const updateCompanyLegalEntityPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043B\u0438\u0446\u0430 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438',
		),
});

export const updateCompanyLegalEntity200Schema = z.lazy(
	() => companyLegalEntitySchema,
);

export const updateCompanyLegalEntityMutationRequestSchema = z.lazy(
	() => updateCompanyLegalEntityDtoSchema,
);

export const updateCompanyLegalEntityMutationResponseSchema = z.lazy(
	() => companyLegalEntitySchema,
);
