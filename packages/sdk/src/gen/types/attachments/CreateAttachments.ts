import type { CreateAttachmentsResponse } from '../CreateAttachmentsResponse';
import type { CreateManyAttachmentDto } from '../CreateManyAttachmentDto';

export type CreateAttachments200 = CreateAttachmentsResponse;
export type CreateAttachmentsMutationRequest = CreateManyAttachmentDto;
export type CreateAttachmentsMutationResponse = CreateAttachmentsResponse;
export type CreateAttachmentsMutation = {
	Response: CreateAttachmentsMutationResponse;
	Request: CreateAttachmentsMutationRequest;
};
