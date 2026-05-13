import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeletePasswordMutationResponse,
	DeletePasswordPathParams,
} from '../../../types/users/DeletePassword';

/**
 * @description Удаление пароля пользователя.
 * @summary Удалить пароль
 * @link /api/users/:id/password
 */
export async function deletePassword(
	id: DeletePasswordPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeletePasswordMutationResponse>> {
	const res = await client<DeletePasswordMutationResponse>({
		method: 'delete',
		url: `/api/users/${id}/password`,
		...options,
	});
	return res;
}
