import type { WorkActEntity } from '../WorkActEntity';

export type DeleteWorkActPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteWorkAct200 = WorkActEntity;
export type DeleteWorkActMutationResponse = WorkActEntity;
export type DeleteWorkActMutation = {
	Response: DeleteWorkActMutationResponse;
	PathParams: DeleteWorkActPathParams;
};
