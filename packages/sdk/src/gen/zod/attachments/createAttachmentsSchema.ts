import { z } from 'zod';
import { createAttachmentsResponseSchema } from '../createAttachmentsResponseSchema';
import { createManyAttachmentDtoSchema } from '../createManyAttachmentDtoSchema';

export const createAttachments200Schema = z.lazy(
	() => createAttachmentsResponseSchema,
);

export const createAttachmentsMutationRequestSchema = z.lazy(
	() => createManyAttachmentDtoSchema,
);

export const createAttachmentsMutationResponseSchema = z.lazy(
	() => createAttachmentsResponseSchema,
);
