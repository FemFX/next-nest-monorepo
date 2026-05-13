import type { ReorderTaskDto } from '../ReorderTaskDto';
import type { TaskableEntity } from '../TaskableEntity';

export type ReorderTaskEntitiesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	entityId: number;
	/**
	 * @type string
	 */
	entityType: TaskableEntity;
};
export type ReorderTaskEntities200 = unknown;
export type ReorderTaskEntitiesMutationRequest = ReorderTaskDto;
export type ReorderTaskEntitiesMutationResponse = unknown;
export type ReorderTaskEntitiesMutation = {
	Response: ReorderTaskEntitiesMutationResponse;
	Request: ReorderTaskEntitiesMutationRequest;
	PathParams: ReorderTaskEntitiesPathParams;
};
