import type { UserEntity } from '../UserEntity';

export type DeletePasswordPathParams = {
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	id: number;
};
export type DeletePassword200 = UserEntity;
export type DeletePasswordMutationResponse = UserEntity;
export type DeletePasswordMutation = {
	Response: DeletePasswordMutationResponse;
	PathParams: DeletePasswordPathParams;
};
