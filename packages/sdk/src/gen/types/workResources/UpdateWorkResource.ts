import type { ResourceOnWorkEntity } from '../ResourceOnWorkEntity';
import type { UpdateResourceOnWorkDto } from '../UpdateResourceOnWorkDto';

export type UpdateWorkResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	resourceId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type UpdateWorkResource200 = ResourceOnWorkEntity;
export type UpdateWorkResourceMutationRequest = UpdateResourceOnWorkDto;
export type UpdateWorkResourceMutationResponse = ResourceOnWorkEntity;
export type UpdateWorkResourceMutation = {
	Response: UpdateWorkResourceMutationResponse;
	Request: UpdateWorkResourceMutationRequest;
	PathParams: UpdateWorkResourcePathParams;
};
