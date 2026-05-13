import { z } from 'zod';
import { changePasswordDtoSchema } from '../changePasswordDtoSchema';
import { userEntitySchema } from '../userEntitySchema';

export const changePasswordPathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
		),
});
/**
 * @description Пароль успешно изменён. Возвращает обновлённого пользователя.
 */
export const changePassword200Schema = z.lazy(() => userEntitySchema);
/**
 * @description Ошибка запроса.\n      Возникает, если пользователь не является администратором и при этом не передан текущий пароль (MissingCurrentPasswordException)\n      или текущий пароль неверен (InvalidCurrentPasswordException).
 */
export const changePassword400Schema = z.unknown();
/**
 * @description Ошибка прав доступа.\n      Возникает, если пользователь пытается изменить чужой пароль,\n      не имея прав администратора (CannotChangePasswordException).
 */
export const changePassword403Schema = z.unknown();

export const changePasswordMutationRequestSchema = z.lazy(
	() => changePasswordDtoSchema,
);
/**
 * @description Пароль успешно изменён. Возвращает обновлённого пользователя.
 */
export const changePasswordMutationResponseSchema = z.lazy(
	() => userEntitySchema,
);
