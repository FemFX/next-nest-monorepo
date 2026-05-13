import type { CreateStageDto } from '../CreateStageDto';
import type { StageEntity } from '../StageEntity';

export type CreateStage200 = StageEntity;
export type CreateStageMutationRequest = CreateStageDto;
export type CreateStageMutationResponse = StageEntity;
export type CreateStageMutation = {
	Response: CreateStageMutationResponse;
	Request: CreateStageMutationRequest;
};
