import type { ResourceOnWorkEntity } from '../ResourceOnWorkEntity';

export type DeleteWorkResourcePathParams = {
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
export type DeleteWorkResource200 = ResourceOnWorkEntity;
export type DeleteWorkResourceMutationResponse = ResourceOnWorkEntity;
export type DeleteWorkResourceMutation = {
	Response: DeleteWorkResourceMutationResponse;
	PathParams: DeleteWorkResourcePathParams;
};
