import { z } from 'zod';

import { counterpartySchema } from '../models';

export const counterpartySubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('Counterparty'), counterpartySchema]),
]);

export type CounterpartySubject = z.infer<typeof counterpartySubject>;
