import type { WorkEntity } from '../WorkEntity';

export type DeleteWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteWork200 = WorkEntity;
export type DeleteWorkMutationResponse = WorkEntity;
export type DeleteWorkMutation = {
	Response: DeleteWorkMutationResponse;
	PathParams: DeleteWorkPathParams;
};
