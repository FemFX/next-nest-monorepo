import type { UpdateWorkActDto } from '../UpdateWorkActDto';
import type { WorkActEntity } from '../WorkActEntity';

export type UpdateWorkActPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateWorkAct200 = WorkActEntity;
export type UpdateWorkActMutationRequest = UpdateWorkActDto;
export type UpdateWorkActMutationResponse = WorkActEntity;
export type UpdateWorkActMutation = {
	Response: UpdateWorkActMutationResponse;
	Request: UpdateWorkActMutationRequest;
	PathParams: UpdateWorkActPathParams;
};
