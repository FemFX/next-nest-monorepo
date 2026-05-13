import { z } from 'zod';
import type { CreateManyAttachmentDto } from '../types/CreateManyAttachmentDto';
import { attachmentableEntitySchema } from './attachmentableEntitySchema';

export const createManyAttachmentDtoSchema = z.object({
	entityType: z.lazy(() => attachmentableEntitySchema),
	entityId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
		),
	data: z
		.array(
			z.object({
				title: z.coerce
					.string()
					.min(1)
					.max(255)
					.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
				entityType: z.lazy(() => attachmentableEntitySchema),
				entityId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					),
				objectId: z.coerce
					.string()
					.describe(
						'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435',
					),
			}),
		)
		.describe(
			'\u041C\u0430\u0441\u0441\u0438\u0432 \u0432\u043B\u043E\u0436\u0435\u043D\u0438\u0439',
		),
}) as z.ZodType<CreateManyAttachmentDto>;
