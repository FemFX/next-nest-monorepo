import type { ChangePasswordDto } from '../ChangePasswordDto';
import type { UserEntity } from '../UserEntity';

export type ChangePasswordPathParams = {
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	id: number;
};
/**
 * @description Пароль успешно изменён. Возвращает обновлённого пользователя.
 */
export type ChangePassword200 = UserEntity;
/**
 * @description Ошибка запроса.\n      Возникает, если пользователь не является администратором и при этом не передан текущий пароль (MissingCurrentPasswordException)\n      или текущий пароль неверен (InvalidCurrentPasswordException).
 */
export type ChangePassword400 = unknown;
/**
 * @description Ошибка прав доступа.\n      Возникает, если пользователь пытается изменить чужой пароль,\n      не имея прав администратора (CannotChangePasswordException).
 */
export type ChangePassword403 = unknown;
export type ChangePasswordMutationRequest = ChangePasswordDto;
/**
 * @description Пароль успешно изменён. Возвращает обновлённого пользователя.
 */
export type ChangePasswordMutationResponse = UserEntity;
export type ChangePasswordMutation = {
	Response: ChangePasswordMutationResponse;
	Request: ChangePasswordMutationRequest;
	PathParams: ChangePasswordPathParams;
	Errors: ChangePassword400 | ChangePassword403;
};
