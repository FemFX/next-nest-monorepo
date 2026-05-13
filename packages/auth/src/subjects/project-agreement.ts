import { z } from 'zod';

import { projectAgreementSchema } from '../models';

export const projectAgreementSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ProjectAgreement'), projectAgreementSchema]),
]);

export type ProjectAgreementSubject = z.infer<typeof projectAgreementSubject>;
