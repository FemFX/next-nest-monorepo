import type { UserEntity } from '../UserEntity';

export type DeleteUserPathParams = {
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	id: number;
};
export type DeleteUser200 = UserEntity;
export type DeleteUserMutationResponse = UserEntity;
export type DeleteUserMutation = {
	Response: DeleteUserMutationResponse;
	PathParams: DeleteUserPathParams;
};
