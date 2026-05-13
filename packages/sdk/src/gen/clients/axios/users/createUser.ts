import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateUserMutationRequest,
	CreateUserMutationResponse,
} from '../../../types/users/CreateUser';

/**
 * @description Создание нового пользователя.
 * @summary Создать
 * @link /api/users
 */
export async function createUser(
	data: CreateUserMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateUserMutationResponse>> {
	const res = await client<
		CreateUserMutationResponse,
		CreateUserMutationRequest
	>({ method: 'post', url: '/api/users', data, ...options });
	return res;
}
