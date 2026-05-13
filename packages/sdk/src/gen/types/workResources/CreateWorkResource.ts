import type { CreateResourceOnWorkDto } from '../CreateResourceOnWorkDto';
import type { ResourceOnWorkEntity } from '../ResourceOnWorkEntity';

export type CreateWorkResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type CreateWorkResource200 = ResourceOnWorkEntity;
export type CreateWorkResourceMutationRequest = CreateResourceOnWorkDto;
export type CreateWorkResourceMutationResponse = ResourceOnWorkEntity;
export type CreateWorkResourceMutation = {
	Response: CreateWorkResourceMutationResponse;
	Request: CreateWorkResourceMutationRequest;
	PathParams: CreateWorkResourcePathParams;
};
