import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateUserMutationRequest,
	UpdateUserMutationResponse,
	UpdateUserPathParams,
} from '../../../types/users/UpdateUser';

/**
 * @description Обновление существующего пользователя.
 * @summary Обновить
 * @link /api/users/:id
 */
export async function updateUser(
	id: UpdateUserPathParams['id'],
	data?: UpdateUserMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateUserMutationResponse>> {
	const res = await client<
		UpdateUserMutationResponse,
		UpdateUserMutationRequest
	>({ method: 'patch', url: `/api/users/${id}`, data, ...options });
	return res;
}
