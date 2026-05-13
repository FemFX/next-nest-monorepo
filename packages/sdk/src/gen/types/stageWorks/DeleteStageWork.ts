import type { WorkOnStageEntity } from '../WorkOnStageEntity';

export type DeleteStageWorkPathParams = {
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
export type DeleteStageWork200 = WorkOnStageEntity;
export type DeleteStageWorkMutationResponse = WorkOnStageEntity;
export type DeleteStageWorkMutation = {
	Response: DeleteStageWorkMutationResponse;
	PathParams: DeleteStageWorkPathParams;
};
