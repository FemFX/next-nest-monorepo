import type { UpdateWorkDto } from '../UpdateWorkDto';
import type { WorkEntity } from '../WorkEntity';

export type UpdateWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateWork200 = WorkEntity;
export type UpdateWorkMutationRequest = UpdateWorkDto;
export type UpdateWorkMutationResponse = WorkEntity;
export type UpdateWorkMutation = {
	Response: UpdateWorkMutationResponse;
	Request: UpdateWorkMutationRequest;
	PathParams: UpdateWorkPathParams;
};
