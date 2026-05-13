import type { ResourceEntity } from '../ResourceEntity';

export type DeleteResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteResource200 = ResourceEntity;
export type DeleteResourceMutationResponse = ResourceEntity;
export type DeleteResourceMutation = {
	Response: DeleteResourceMutationResponse;
	PathParams: DeleteResourcePathParams;
};
