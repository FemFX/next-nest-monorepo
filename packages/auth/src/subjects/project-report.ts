import { z } from 'zod';

import { projectReportSchema } from '../models';

export const projectReportSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('ProjectReport'), projectReportSchema]),
]);

export type ProjectReportSubject = z.infer<typeof projectReportSubject>;
