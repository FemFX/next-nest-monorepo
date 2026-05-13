import { z } from 'zod';

import { contactSchema } from '../models';

export const contactSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('Contact'), contactSchema]),
]);

export type ContactSubject = z.infer<typeof contactSubject>;
