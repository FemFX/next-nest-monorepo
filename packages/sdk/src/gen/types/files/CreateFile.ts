import type { CreateFileDto } from '../CreateFileDto';
import type { FileEntity } from '../FileEntity';

export type CreateFile200 = FileEntity;
export type CreateFileMutationRequest = CreateFileDto;
export type CreateFileMutationResponse = FileEntity;
export type CreateFileMutation = {
	Response: CreateFileMutationResponse;
	Request: CreateFileMutationRequest;
};
