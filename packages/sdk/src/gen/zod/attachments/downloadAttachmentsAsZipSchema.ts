import { z } from 'zod';

export const downloadAttachmentsAsZipQueryParamsSchema = z
	.object({ ids: z.array(z.coerce.string()).optional() })
	.optional();

export const downloadAttachmentsAsZip200Schema = z.unknown();

export const downloadAttachmentsAsZipQueryResponseSchema = z.unknown();
