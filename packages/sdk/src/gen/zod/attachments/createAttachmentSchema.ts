import { z } from 'zod';
import { attachmentEntitySchema } from '../attachmentEntitySchema';
import { createAttachmentDtoSchema } from '../createAttachmentDtoSchema';

export const createAttachment200Schema = z.lazy(() => attachmentEntitySchema);

export const createAttachmentMutationRequestSchema = z.lazy(
	() => createAttachmentDtoSchema,
);

export const createAttachmentMutationResponseSchema = z.lazy(
	() => attachmentEntitySchema,
);
