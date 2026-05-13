import type { AttachmentEntity } from '../AttachmentEntity';
import type { CreateAttachmentDto } from '../CreateAttachmentDto';

export type CreateAttachment200 = AttachmentEntity;
export type CreateAttachmentMutationRequest = CreateAttachmentDto;
export type CreateAttachmentMutationResponse = AttachmentEntity;
export type CreateAttachmentMutation = {
	Response: CreateAttachmentMutationResponse;
	Request: CreateAttachmentMutationRequest;
};
