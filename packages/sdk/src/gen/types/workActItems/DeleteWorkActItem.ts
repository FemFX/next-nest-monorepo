import type { WorkActItemEntity } from '../WorkActItemEntity';

export type DeleteWorkActItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteWorkActItem200 = WorkActItemEntity;
export type DeleteWorkActItemMutationResponse = WorkActItemEntity;
export type DeleteWorkActItemMutation = {
	Response: DeleteWorkActItemMutationResponse;
	PathParams: DeleteWorkActItemPathParams;
};
