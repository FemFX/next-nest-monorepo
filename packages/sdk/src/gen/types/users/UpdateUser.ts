import type { UpdateUserDto } from '../UpdateUserDto';
import type { UserEntity } from '../UserEntity';

export type UpdateUserPathParams = {
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	id: number;
};
export type UpdateUser200 = UserEntity;
export type UpdateUserMutationRequest = UpdateUserDto;
export type UpdateUserMutationResponse = UserEntity;
export type UpdateUserMutation = {
	Response: UpdateUserMutationResponse;
	Request: UpdateUserMutationRequest;
	PathParams: UpdateUserPathParams;
};
