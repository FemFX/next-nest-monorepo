import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteUserMutationResponse,
	DeleteUserPathParams,
} from '../../../types/users/DeleteUser';

/**
 * @description Удаление пользователя.
 * @summary Удалить
 * @link /api/users/:id
 */
export async function deleteUser(
	id: DeleteUserPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteUserMutationResponse>> {
	const res = await client<DeleteUserMutationResponse>({
		method: 'delete',
		url: `/api/users/${id}`,
		...options,
	});
	return res;
}
