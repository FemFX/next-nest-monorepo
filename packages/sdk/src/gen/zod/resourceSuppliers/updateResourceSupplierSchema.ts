import { z } from 'zod';
import { supplierOnResourceEntitySchema } from '../supplierOnResourceEntitySchema';
import { updateSupplierOnResourceDtoSchema } from '../updateSupplierOnResourceDtoSchema';

export const updateResourceSupplierPathParamsSchema = z.object({
	supplierId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
	resourceId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
});

export const updateResourceSupplier200Schema = z.lazy(
	() => supplierOnResourceEntitySchema,
);

export const updateResourceSupplierMutationRequestSchema = z.lazy(
	() => updateSupplierOnResourceDtoSchema,
);

export const updateResourceSupplierMutationResponseSchema = z.lazy(
	() => supplierOnResourceEntitySchema,
);
