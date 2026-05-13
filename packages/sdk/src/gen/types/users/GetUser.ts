import type { UserEntity } from '../UserEntity';

export type GetUserPathParams = {
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	id: number;
};
export type GetUser200 = UserEntity;
export type GetUserQueryResponse = UserEntity;
export type GetUserQuery = {
	Response: GetUserQueryResponse;
	PathParams: GetUserPathParams;
};
