import type { UpdateWorkOnStageDto } from '../UpdateWorkOnStageDto';
import type { WorkOnStageEntity } from '../WorkOnStageEntity';

export type UpdateStageWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
};
export type UpdateStageWork200 = WorkOnStageEntity;
export type UpdateStageWorkMutationRequest = UpdateWorkOnStageDto;
export type UpdateStageWorkMutationResponse = WorkOnStageEntity;
export type UpdateStageWorkMutation = {
	Response: UpdateStageWorkMutationResponse;
	Request: UpdateStageWorkMutationRequest;
	PathParams: UpdateStageWorkPathParams;
};
