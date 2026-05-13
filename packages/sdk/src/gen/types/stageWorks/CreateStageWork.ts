import type { CreateWorkOnStageDto } from '../CreateWorkOnStageDto';
import type { WorkOnStageEntity } from '../WorkOnStageEntity';

export type CreateStageWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
};
export type CreateStageWork200 = WorkOnStageEntity;
export type CreateStageWorkMutationRequest = CreateWorkOnStageDto;
export type CreateStageWorkMutationResponse = WorkOnStageEntity;
export type CreateStageWorkMutation = {
	Response: CreateStageWorkMutationResponse;
	Request: CreateStageWorkMutationRequest;
	PathParams: CreateStageWorkPathParams;
};
