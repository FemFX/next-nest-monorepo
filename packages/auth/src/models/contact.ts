import { z } from 'zod';

export const contactSchema = z.object({
	__typename: z.literal('Contact').default('Contact'),
	id: z.number().int().positive(),
});

export type Contact = z.infer<typeof contactSchema>;
