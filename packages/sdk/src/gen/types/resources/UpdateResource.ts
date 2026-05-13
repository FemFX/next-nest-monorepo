import type { ResourceEntity } from '../ResourceEntity';
import type { UpdateResourceDto } from '../UpdateResourceDto';

export type UpdateResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateResource200 = ResourceEntity;
export type UpdateResourceMutationRequest = UpdateResourceDto;
export type UpdateResourceMutationResponse = ResourceEntity;
export type UpdateResourceMutation = {
	Response: UpdateResourceMutationResponse;
	Request: UpdateResourceMutationRequest;
	PathParams: UpdateResourcePathParams;
};
