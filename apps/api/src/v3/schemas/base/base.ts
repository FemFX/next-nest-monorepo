import { z } from 'src/v3/lib/z';
import { id } from './id';

export const BaseSchema = z.object({
	id: id.readonly(),
	createdAt: z.date().readonly().describe('Дата создания').openapi({
		type: 'string',
		format: 'date-time',
	}),
	updatedAt: z
		.date()
		.readonly()
		.describe('Дата последнего обновления')
		.openapi({
			type: 'string',
			format: 'date-time',
		}),
});
