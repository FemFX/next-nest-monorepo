/**
 * @description Схема для смены пароля
 */
export type ChangePasswordDto = {
	/**
	 * @description Текущий пароль пользователя
	 * @type string
	 */
	password: string;
	/**
	 * @description Новый пароль пользователя
	 * @type string | undefined
	 */
	newPassword?: string;
};
