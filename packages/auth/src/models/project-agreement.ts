import { z } from 'zod';

export const projectAgreementSchema = z.object({
	__typename: z.literal('ProjectAgreement').default('ProjectAgreement'),
	id: z.number().int().positive(),
});

export type ProjectAgreement = z.infer<typeof projectAgreementSchema>;
