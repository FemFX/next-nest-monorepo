import { z } from 'zod';
import type { CreateContactOnCounterpartyDto } from '../types/CreateContactOnCounterpartyDto';

export const createContactOnCounterpartyDtoSchema = z.object({
	contactId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430',
		),
	comment: z.union([z.coerce.string(), z.null()]).optional(),
}) as z.ZodType<CreateContactOnCounterpartyDto>;
