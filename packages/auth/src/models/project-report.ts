import { z } from 'zod';

export const projectReportSchema = z.object({
	__typename: z.literal('ProjectReport').default('ProjectReport'),
	id: z.number().int().positive(),
});

export type ProjectReport = z.infer<typeof projectReportSchema>;
